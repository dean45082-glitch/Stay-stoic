package com.staystoic.app;

import android.app.Activity;
import android.app.Dialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.PersistableBundle;
import android.view.View;
import android.webkit.*;
import android.widget.LinearLayout;
import android.widget.Button;
import android.widget.TextView;
import org.json.JSONObject;

// Only the offline asset page can call this bridge. The remote view never gets
// a JavascriptInterface, file access, login tokens from the app or a Gemini key.
public final class WritingCoach {
    private static final String ORIGIN = "https://stay-stoic-marco.light-gull-1332.chatgpt.site";
    private static final String PAGE = ORIGIN + "/coach-android";
    private final Activity activity;
    private final WebView lesson;
    private final Handler main = new Handler(Looper.getMainLooper());
    private Dialog dialog;
    private TextView status;
    private WebView remote;
    private WebMessagePort port;
    private String active;
    private boolean delivered;

    WritingCoach(Activity a, WebView view) { activity=a; lesson=view; }

    private void openBrowser(String path) {
        try {activity.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(ORIGIN+path)));}
        catch (android.content.ActivityNotFoundException e) {
            android.widget.Toast.makeText(activity,"No web browser found.",android.widget.Toast.LENGTH_LONG).show();
        }
    }
    @JavascriptInterface public void settings() { main.post(()->openBrowser("/gemini")); }

    // Explicit fallback for providers that only allow sign-in in a full browser.
    // The link never carries the draft. The learner chooses when to paste it.
    @JavascriptInterface public void copyAndOpen(String payload) {
        if(payload==null || payload.length()>26000)return;
        main.post(()->{
            ClipboardManager clipboard=(ClipboardManager)activity.getSystemService(Context.CLIPBOARD_SERVICE);
            if(clipboard==null)return;
            ClipData clip=ClipData.newPlainText("Stay Stoic exercise","STAY-STOIC-1\n"+payload);
            PersistableBundle extras=new PersistableBundle();
            extras.putBoolean("android.content.extra.IS_SENSITIVE",true);
            clip.getDescription().setExtras(extras);
            clipboard.setPrimaryClip(clip);
            openBrowser("/coach-mobile");
        });
    }
    @JavascriptInterface public void check(String id,String body) {
        if(id==null || !id.matches("[0-9a-z]{1,18}") || body==null || body.length()>26000)return;
        main.post(()->start(id,body));
    }
    private void start(String id,String body){
        if(activity.isFinishing() || activity.isDestroyed() || active!=null)return;
        active=id;
        delivered=false;
        WebView page=new WebView(activity);
        remote=page;
        WebSettings settings=page.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setCacheMode(WebSettings.LOAD_NO_CACHE);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        showPage(page,id);
        page.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest request){
                return !"https".equals(request.getUrl().getScheme());
            }
            @Override public void onReceivedError(WebView v,WebResourceRequest request,WebResourceError e){
                if(v==remote&&request.isForMainFrame())fail(id,"network");
            }
            @Override public void onReceivedHttpError(WebView v,WebResourceRequest request,WebResourceResponse e){
                if(v==remote && request.isForMainFrame() && e.getStatusCode()>=500)fail(id,"unavailable");
            }
            @Override public void onPageFinished(WebView v,String url){
                if(v!=remote || port!=null || !id.equals(active) || url==null || !url.equals(v.getUrl()))return;
                if(!trusted(url)){
                    signIn(v);return;
                }
                v.evaluateJavascript("window.StoicCoachReady===true",ready->{
                    if(v!=remote || !id.equals(active)|| port!=null || !trusted(v.getUrl()))return;
                    if(!"true".equals(ready)){signIn(v);return;}
                    CookieManager.getInstance().flush();
                    v.setVisibility(View.INVISIBLE);
                    status.setText("Contacting Stay Stoic+…");
                    connect(v,id,body);
                });
            }
        });
        main.postDelayed(()->fail(id,"signin"),145000);
        page.loadUrl(PAGE);
    }
    private boolean trusted(String url){
        if(url==null)return false;
        Uri uri=Uri.parse(url);
        String path=uri.getPath();
        return "https".equals(uri.getScheme()) && Uri.parse(ORIGIN).getAuthority().equals(uri.getAuthority()) &&
          ("/coach-android".equals(path)||"/coach-android.html".equals(path)||"/coach-android/".equals(path));
    }
    private void connect(WebView page,String id,String body){
        WebMessagePort[] channel=page.createWebMessageChannel();
        port=channel[0];
        port.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){
            @Override public void onMessage(WebMessagePort p,WebMessage m){
                if(port==null || remote!=page || !id.equals(active) || !trusted(page.getUrl()))return;
                String raw=m.getData();
                if("ready".equals(raw)){
                    if(delivered)return;
                    delivered=true;
                    status.setText("Checking your draft…");
                    port.postMessage(new WebMessage(body));
                    main.postDelayed(()->fail(id,"network"),36000);
                }else if(delivered){
                    if(raw==null || raw.length()>32000)fail(id,"incomplete");
                    else finish(id,raw);
                }
            }
        });
        page.postWebMessage(new WebMessage("stay-stoic:ready",new WebMessagePort[]{channel[1]}),Uri.parse(ORIGIN));
        main.postDelayed(()->{if(!delivered)fail(id,"bridge");},5000);
    }
    private void signIn(WebView page){
        status.setText("Sign in with the same ChatGPT account as the portal. If sign-in is blocked, go back and use the browser option.");
        page.setVisibility(View.VISIBLE);
    }
    private void showPage(WebView page,String id){
        dialog=new Dialog(activity,android.R.style.Theme_Material_NoActionBar);
        LinearLayout layout=new LinearLayout(activity);
        layout.setOrientation(LinearLayout.VERTICAL);
        layout.setFitsSystemWindows(true);
        layout.setBackgroundColor(0xff1c1b18);
        status=new TextView(activity);
        status.setTextColor(0xffede6d6);
        status.setTextSize(16);
        status.setPadding(36,36,36,26);
        status.setText("Connecting to Stay Stoic+…");
        layout.addView(status);
        Button back=new Button(activity);
        back.setText("Return to lesson");
        back.setOnClickListener(v->fail(id,"cancelled"));
        layout.addView(back);
        layout.addView(page,new LinearLayout.LayoutParams(-1,0,1f));
        page.setVisibility(View.INVISIBLE);
        dialog.setContentView(layout);
        dialog.setOnCancelListener(d->fail(id,"cancelled"));
        dialog.show();
    }
    private void fail(String id,String reason){finish(id,"{\"error\":\""+reason+"\"}");}
    private void finish(String id,String json){
        if(!id.equals(active))return;
        close();
        if(!activity.isDestroyed())lesson.evaluateJavascript("window.StoicCoachReply("+JSONObject.quote(id)+","+JSONObject.quote(json)+")",null);
    }
    void close(){
        active=null;
        main.removeCallbacksAndMessages(null);
        if(port!=null){port.close();port=null;}
        if(dialog!=null){dialog.dismiss();dialog=null;}
        status=null;
        if(remote!=null){
            WebView v=remote;
            remote=null;
            if(v.getParent() instanceof android.view.ViewGroup)((android.view.ViewGroup)v.getParent()).removeView(v);
            v.stopLoading();
            v.destroy();
        }
    }
}
