package com.staystoic.app;

import android.app.Activity;
import android.app.Dialog;
import android.content.Intent;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.webkit.*;
import android.widget.LinearLayout;
import android.widget.Button;
import org.json.JSONObject;

// Keep the authenticated site and the offline lesson in separate WebViews.
// No Android interface or local files are exposed to the sign-in page.
public final class WritingCoach {
    private static final String ORIGIN = "https://stay-stoic-marco.light-gull-1332.chatgpt.site";
    private static final String PAGE = ORIGIN + "/coach-android.html";
    private final Activity activity;
    private final WebView lesson;
    private final Handler main = new Handler(Looper.getMainLooper());
    private Dialog login;
    private WebView remote;
    private WebMessagePort port;
    private String active;

    WritingCoach(Activity a, WebView view) { activity = a; lesson = view; }

    @JavascriptInterface public void settings() {
        main.post(() -> {
            try {activity.startActivity(new Intent(Intent.ACTION_VIEW,Uri.parse(ORIGIN + "/gemini.html")));}
            catch (android.content.ActivityNotFoundException ignored) { }
        });
    }

    @JavascriptInterface public void check(String id, String body) {
        if (id==null || !id.matches("[0-9a-z]{1,18}") || body==null || body.length()>26000) return;
        main.post(() -> start(id, body));
    }

    private void start(String id, String body) {
        if (activity.isFinishing() || activity.isDestroyed() || active!=null) return;
        active = id;
        WebView page = new WebView(activity);
        remote = page;
        page.getSettings().setJavaScriptEnabled(true);
        page.getSettings().setDomStorageEnabled(true);
        page.getSettings().setAllowFileAccess(false);
        page.getSettings().setAllowContentAccess(false);
        page.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return !"https".equals(request.getUrl().getScheme());
            }
            @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
                if(r.isForMainFrame() && v==remote) finish(id,"{\"error\":\"unavailable\"}");
            }
            @Override public void onPageFinished(WebView v, String url) {
                if(v!=remote || port!=null || !id.equals(active) || !url.equals(v.getUrl())) return;
                if(!PAGE.equals(url) && !(ORIGIN+"/coach-android").equals(url)) {
                    if(login==null) showLogin(v,id);
                    return;
                }
                if(login!=null) login.hide();
                WebMessagePort[] pair = v.createWebMessageChannel();
                port = pair[0];
                port.setWebMessageCallback(new WebMessagePort.WebMessageCallback(){
                    @Override public void onMessage(WebMessagePort p, WebMessage m) {
                        String raw = m.getData();
                        if(p==port) finish(id,raw!=null && raw.length()<32000?raw:"{\"error\":\"incomplete\"}");
                    }
                });
                v.postWebMessage(new WebMessage(body,new WebMessagePort[]{pair[1]}),Uri.parse(ORIGIN));
                main.postDelayed(() -> finish(id,"{\"error\":\"unavailable\"}"),35000);
            }
        });
        main.postDelayed(() -> finish(id,"{\"error\":\"signin\"}"),150000);
        page.loadUrl(PAGE);
    }

    private void showLogin(WebView page,String id) {
        login = new Dialog(activity, android.R.style.Theme_Material_NoActionBar);
        LinearLayout layout = new LinearLayout(activity);
        layout.setOrientation(LinearLayout.VERTICAL);
        Button back = new Button(activity);
        back.setText("Cancel sign-in and return to lesson");
        back.setOnClickListener(v -> finish(id,"{\"error\":\"cancelled\"}"));
        layout.addView(back);
        layout.addView(page,new LinearLayout.LayoutParams(-1,0,1f));
        login.setContentView(layout);
        login.setOnCancelListener(d -> finish(id,"{\"error\":\"cancelled\"}"));
        login.show();
    }
    private void finish(String id,String json) {
        if(!id.equals(active)) return;
        close();
        if(!activity.isDestroyed()) lesson.evaluateJavascript("window.StoicCoachReply("+JSONObject.quote(id)+","+JSONObject.quote(json)+")",null);
    }
    void close() {
        active = null;
        main.removeCallbacksAndMessages(null);
        if(port!=null) {port.close();port=null;}
        if(login!=null) {login.dismiss();login=null;}
        if(remote!=null) {
            WebView v=remote;
            remote=null;
            if(v.getParent() instanceof android.view.ViewGroup) ((android.view.ViewGroup)v.getParent()).removeView(v);
            v.stopLoading();
            v.destroy();
        }
    }
}
