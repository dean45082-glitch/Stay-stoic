(function (w) {
  'use strict';

  const React = w.React;
  if (!React) return;
  const h = React.createElement;
  const { useState, useEffect } = React;

  const COLORS = {
    bg: '#1C1B18',
    bgSoft: '#242320',
    marble: '#EDE6D6',
    marbleDim: '#B8AF9C',
    bronze: '#8A6D3B',
    bronzeLight: '#C9A768',
    gold: '#D9B24C',
    verdigris: '#4A5D52',
    terracotta: '#7A2E2E',
    line: '#3A3730'
  };
  const serif = "Georgia, 'Times New Roman', serif";
  const sans = "-apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif";

  const LEGACY_META_KEY = 'staystoic_meta_v4';
  const C1_META_KEY = 'staystoic_c1_meta_v1';
  const C1_PROGRESS_KEY = 'staystoic_c1_progress_v1';
  const AMAZON_META_KEY = 'staystoic_amazon_meta_v1';
  const AMAZON_PROGRESS_KEY = 'staystoic_amazon_progress_v1';
  const RATE_KEY = 'stayStoicSpeechRate';

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { console.error(e); }
  }

  function defaultC1Meta() {
    return { day: 1, streak: 0, lastCompletedDay: 0, completedDays: [] };
  }

  function currentRate() {
    try {
      const n = Number(localStorage.getItem(RATE_KEY));
      return Number.isFinite(n) && n >= 0.6 && n <= 1.4 ? n : 1;
    } catch {
      return 1;
    }
  }

  function setRate(rate) {
    const n = Math.max(0.6, Math.min(1.4, Number(rate) || 1));
    try { localStorage.setItem(RATE_KEY, String(n)); } catch {}
    try { w.StoicAudio?.setRate(n); } catch {}
    try { w.AndroidTTS?.setSpeechRate?.(n); } catch {}
    return n;
  }

  function c1Speak(text, rate, status) {
    const r = rate || currentRate();
    if (!text) return;
    try {
      if (w.StoicAudio?.speak) {
        w.StoicAudio.speak(text, r, status);
        return;
      }
      if (w.AndroidTTS?.speak) {
        w.AndroidTTS.setSpeechRate?.(r);
        w.AndroidTTS.speak(text);
        status?.("Android text-to-speech.");
        return;
      }
      if (!w.speechSynthesis) {
        status?.("Audio unavailable.");
        return;
      }
      w.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = r;
      u.onend = () => status?.("Playback complete.");
      u.onerror = () => status?.("Unable to play audio.");
      w.speechSynthesis.speak(u);
    } catch {
      status?.("Unable to play audio.");
    }
  }

  function pct(done, total) {
    return total ? Math.round((done / total) * 100) : 0;
  }

  const card = {
    background: COLORS.bgSoft,
    border: '1px solid ' + COLORS.line,
    borderRadius: 16,
    padding: '18px 16px',
    marginBottom: 14,
    boxShadow: '0 12px 30px rgba(0,0,0,0.18)'
  };

  const ghost = {
    background: 'transparent',
    border: '1px solid ' + COLORS.line,
    color: COLORS.marbleDim,
    borderRadius: 10,
    padding: '10px 14px',
    minHeight: 42,
    fontSize: 12,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    cursor: 'pointer',
    fontFamily: sans
  };

  function primary(bg) {
    return {
      width: '100%',
      padding: '15px 18px',
      minHeight: 52,
      background: bg || COLORS.bronze,
      color: COLORS.marble,
      border: 'none',
      borderRadius: 12,
      fontSize: 15,
      fontFamily: sans,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      cursor: 'pointer',
      marginTop: 8
    };
  }

  function ProgressLine({ value }) {
    return h('div', {
      style: {
        height: 6,
        background: COLORS.bg,
        borderRadius: 999,
        overflow: 'hidden',
        marginTop: 10
      }
    }, h('div', {
      style: {
        width: Math.max(value ? 3 : 0, value) + '%',
        height: '100%',
        background: COLORS.bronze,
        borderRadius: 999
      }
    }));
  }

  function ModuleCard({ title, subtitle, author, image, done, total, onClick, preparing, english=true }) {
    const started = done > 0;
    const value = total ? pct(done, total) : 0;
    return h('div', {
      onClick: preparing ? undefined : onClick,
      role:'button', tabIndex:preparing?-1:0,
      onKeyDown:e=>{if(!preparing && (e.key==='Enter'||e.key===' ')){e.preventDefault();onClick();}},
      lang: english ? "en" : undefined,
      style: {
        ...card,
        position: 'relative',
        overflow: 'hidden',
        minHeight: 188,
        cursor: preparing ? 'default' : 'pointer',
        opacity: preparing ? 0.78 : 1,
        background: 'linear-gradient(135deg, #242320 0%, #1C1B18 100%)'
      }
    },
      h('div', { style: { position: 'relative', zIndex: 2, width: '68%' } },
        h('div', {
          style: {
            color: COLORS.bronzeLight,
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 1.2,
            marginBottom: 8
          }
        }, author),
        h('div', {
          style: {
            color: COLORS.marble,
            fontFamily: serif,
            fontSize: 26,
            lineHeight: 1.08,
            marginBottom: 8
          }
        }, title),
        h('div', {
          style: {
            color: COLORS.marbleDim,
            fontSize: 12,
            lineHeight: 1.5,
            minHeight: 36
          }
        }, subtitle),
        preparing
          ? h('div', {
              style: {
                display: 'inline-block',
                marginTop: 16,
                padding: '8px 11px',
                borderRadius: 999,
                border: '1px solid ' + COLORS.bronze,
                color: COLORS.bronzeLight,
                fontSize: 11,
                fontWeight: 700
              }
            }, "Coming soon")
          : h(React.Fragment, null,
              h(ProgressLine, { value }),
              h('div', {
                style: {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginTop: 8,
                  fontSize: 11
                }
              },
                h('span', { style: { color: COLORS.marbleDim } }, english ? done + ' of ' + total + ' days' : done + " of " + total + " days"),
                h('span', { style: { color: COLORS.bronzeLight, fontWeight: 800 } }, english ? (started ? 'Continue ›' : 'Start ›') : (started ? "Continue ›" : "Start ›"))
              )
            )
      ),
      h('div', {
        style: {
          position: 'absolute',
          inset: '0 0 0 auto',
          width: '48%',
          background: 'linear-gradient(90deg, rgba(28,27,24,0) 0%, rgba(28,27,24,.88) 80%)',
          zIndex: 1
        }
      }),
      h('img', {
        src: image,
        alt: author,
        style: {
          position: 'absolute',
          right: -12,
          bottom: -18,
          width: 178,
          height: 178,
          borderRadius: '50%',
          objectFit: 'cover',
          objectPosition: '50% 18%',
          opacity: preparing ? 0.45 : 0.72,
          filter: 'sepia(.2) contrast(1.05)',
          zIndex: 0
        }
      })
    );
  }

  function ModuleHub({ onSelect }) {
    const legacy = readJSON(LEGACY_META_KEY, null);
    const c1 = readJSON(C1_META_KEY, defaultC1Meta());
    const amazon = readJSON(AMAZON_META_KEY, { day: 1, completedDays: [] });
    const legacyDone = Array.isArray(legacy?.completedDays) ? legacy.completedDays.length : 0;
    const c1Done = Array.isArray(c1?.completedDays) ? c1.completedDays.length : 0;
    const amazonDone = Array.isArray(amazon?.completedDays) ? amazon.completedDays.length : 0;

    return h('div', {
      style: {
        minHeight: '100vh',
        background: COLORS.bg,
        color: COLORS.marble,
        fontFamily: sans
      }
    },
      h('div', {
        style: {
          maxWidth: 520,
          margin: '0 auto',
          padding: '34px 18px 44px'
        }
      },
        h('div', {
          style: {
            textAlign: 'center',
            marginBottom: 26
          }
        },
          h('div', {
            style: {
              color: COLORS.bronzeLight,
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 8
            }
          }, 'STAY STOIC+'),
          h('div', {
            style: {
              fontFamily: serif,
              fontSize: 34,
              lineHeight: 1.08,
              marginBottom: 8
            }
          }, "Choose your path"),
          h('div', {
            style: {
              color: COLORS.marbleDim,
              fontSize: 13,
              lineHeight: 1.55
            }
          }, "Five independent courses. Each keeps its own progress.")
        ),
        h(ModuleCard, {
          title: 'The Stoic & The Prince', author: 'MARCUS AURELIUS & MACHIAVELLI', image: 'marcus-aurelius.webp',
          subtitle: 'Practice Stoic virtues and explore all 26 chapters of The Prince through everyday choices.',
          done: w.StoicPathCount?.() || 0, total: 60, onClick: () => onSelect('path')
        }),
        h(ModuleCard, {
          title: 'English My Way',
          subtitle: "Build a foundation in grammar, listening and everyday expressions.",
          author: "NICCOLÒ MACHIAVELLI",
          image: 'machiavelli.webp',
          done: legacyDone,
          total: 150,
          onClick: () => onSelect('english')
        }),
        h(ModuleCard, {
          title: 'My Way to C1',
          subtitle: "Explore nuance, inference, natural rhythm and the art of rephrasing.",
          author: "EPICTETUS",
          image: 'epictetus.webp',
          done: c1Done,
          total: w.C1_COURSE?.totalDays || 69,
          onClick: () => onSelect('c1')
        }),
        h(ModuleCard, {
          title: 'My Way Up at Amazon',
          subtitle: "Practice C1 English for operations, coaching, handovers and incident response.",
          author: "SENECA",
          image: 'seneca.webp',
          done: amazonDone,
          total: w.AMAZON_COURSE?.lessons?.length ?? 0,
          onClick: () => onSelect('amazon')
        }),
        h(ModuleCard, {title:'My Way Up at Amazon: Peak Season', subtitle:'Advanced radio, operations and leadership practice across 60 days.', english:true, author:'JULIUS CAESAR', image:'julius-caesar.webp', done:readJSON('staystoic_peak_meta_v1', {})?.completedDays?.length || 0, total:w.PEAK_LESSONS.length, onClick:()=>onSelect('peak')
        })
      )
    );
  }

  function ModuleTopBar({ title, onModules, english=true }) {
    return h('nav', {
      'aria-label': english ? 'Module navigation' : "Module navigation",
      lang: english ? 'en' : undefined,
      className: 'module-banner'
    },
      h('div', {
        style: {
          maxWidth: 520,
          margin: '0 auto',
          padding: '0 12px',
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 10
        }
      },
        h('button', {
          type: 'button',
          onClick: onModules,
          className: 'module-return',
          'aria-label': english ? 'Back to modules' : "Back to modules"
        }, h('span', { className: 'module-return-chevron', 'aria-hidden': true }), english ? 'Modules' : "Modules"),
        h('div', {
          style: {
            color: COLORS.bronzeLight,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: .5,
            textAlign: 'right'
          }
        }, title)
      )
    );
  }

  function C1Moment({ day }) {
    return h(w.StayStoicMoment, { day, moduleId: 'c1' });
  }

  function SectionTitle({ num, title, subtitle }) {
    return h('div', {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        marginBottom: 13
      }
    },
      h('div', {
        style: {
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid ' + COLORS.bronze,
          color: COLORS.bronzeLight,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          fontWeight: 800,
          flexShrink: 0
        }
      }, num),
      h('div', null,
        h('div', {
          style: {
            color: COLORS.marble,
            fontFamily: serif,
            fontSize: 18,
            lineHeight: 1.15
          }
        }, title),
        subtitle && h('div', {
          style: {
            color: COLORS.marbleDim,
            fontSize: 11,
            marginTop: 3,
            lineHeight: 1.4
          }
        }, subtitle)
      )
    );
  }

  function AudioButton({ text, rate, status }) {
    return h('button', {
      onClick: () => c1Speak(text, rate, status),
      style: {
        ...ghost,
        padding: '7px 10px',
        minHeight: 36,
        color: COLORS.bronzeLight
      }
    }, '🔊');
  }

  function C1Home({ meta, onOpenDay, onCalendar }) {
    const total = w.C1_COURSE?.totalDays || 69;
    const lesson = w.C1_COURSE?.days?.[Math.max(0, Math.min(total - 1, meta.day - 1))];
    const done = meta.completedDays?.length || 0;
    const value = pct(done, total);
    return h('div', null,
      h('div', {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 13,
          marginBottom: 16
        }
      },
        h('img', {
          src: 'epictetus.webp',
          alt: "Epictetus",
          style: {
            width: 54,
            height: 54,
            borderRadius: '50%',
            objectFit: 'cover',
            border: '1px solid ' + COLORS.bronze
          }
        }),
        h('div', null,
          h('div', {
            style: {
              fontFamily: serif,
              color: COLORS.marble,
              fontSize: 25
            }
          }, 'My Way to C1'),
          h('div', {
            style: {
              color: COLORS.marbleDim,
              fontSize: 11,
              marginTop: 3
            }
          }, "Day " + meta.day + " of " + total + ' · ' + value + "% complete")
        )
      ),
      h(ProgressLine, { value }),
      h('div', { style: { height: 14 } }),
      h(C1Moment, { day: meta.day }),
      h('div', { style: card },
        h('div', {
          style: {
            color: COLORS.bronzeLight,
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: 1.1,
            marginBottom: 7
          }
        }, "TODAY’S LESSON"),
        h('div', {
          style: {
            color: COLORS.marble,
            fontFamily: serif,
            fontSize: 25,
            lineHeight: 1.15
          }
        }, lesson?.title || 'My Way to C1'),
        h('div', {
          style: {
            color: COLORS.marbleDim,
            fontSize: 12,
            lineHeight: 1.55,
            marginTop: 8
          }
        }, lesson?.focus || "Advanced English")
      ),
      h('div', { style: { ...card, padding: '0 16px' } },
        ["Today’s focus", "Model sentences", "Shadowing · 3 rounds", "Deep reading", "Speaking challenge", "Audio speed"].map((x, i) =>
          h('div', {
            key: x,
            style: {
              padding: '13px 0',
              borderBottom: i < 5 ? '1px solid ' + COLORS.line : 'none',
              color: COLORS.marble,
              fontSize: 13
            }
          }, (i + 1) + '. ' + x)
        )
      ),
      h(w.StoicGrades.Status,{course:'c1',day:meta.day,completed:meta.completedDays}),
      h('button', { onClick: onOpenDay, style: primary(COLORS.bronze) }, meta.completedDays?.includes(meta.day) ? "Review day " + meta.day : "Continue"),
      h('button', {
        onClick: onCalendar,
        style: { ...ghost, width: '100%', marginTop: 10 }
      }, "▦ Calendar")
    );
  }

  function C1Calendar({ meta, onPick }) {
    const total = w.C1_COURSE?.totalDays || 69;
    const latest = meta.lastMarkedDay ?? meta.lastCompletedDay ?? 0;
    const weeks = [];
    for (let start = 1; start <= total; start += 7) {
      const end = Math.min(total, start + 6);
      weeks.push([start, end]);
    }
    return h('div', null,
      h('div', {
        style: {
          color: COLORS.marble,
          fontFamily: serif,
          fontSize: 25,
          marginBottom: 6
        }
      }, "Calendar · My Way to C1"),
      h('div', {
        style: {
          color: COLORS.marbleDim,
          fontSize: 12,
          lineHeight: 1.5,
          marginBottom: 18
        }
      }, "✓ Green marks your last saved day. Bronze marks the current day. Review any day at any time."),
      weeks.map((range, wi) => h('div', {
        key: wi,
        style: { marginBottom: 18 }
      },
        h('div', {
          style: {
            color: COLORS.bronzeLight,
            fontSize: 11,
            letterSpacing: .6,
            marginBottom: 7
          }
        }, "BLOCK " + (wi + 1) + " · DAYS " + range[0] + '–' + range[1]),
        h('div', {
          style: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: 7
          }
        },
          Array.from({ length: range[1] - range[0] + 1 }, (_, i) => range[0] + i).map(d => {
            const last = d === latest;
            const current = meta.day === d;
            return h('button', {
              key: d,
              onClick: () => onPick(d),
              'aria-label': last ? `Day ${d}, last saved` : `Day ${d}`,
              style: {
                width: 38,
                height: 38,
                borderRadius: 7,
                border: '1px solid ' + (last ? COLORS.verdigris : current ? COLORS.bronzeLight : COLORS.line),
                background: last ? COLORS.verdigris : current ? COLORS.bronze : COLORS.bgSoft,
                color: last || current ? COLORS.marble : COLORS.marbleDim,
                fontSize: 12,
                cursor: 'pointer'
              }
            }, last ? `${d} ✓` : d);
          })
        )
      ))
    );
  }

  function WorkingCard({ lesson }) {
    const wkg = lesson.working || {};
    const block = (label, text) => h('div', {
      style: {
        padding: '10px 0',
        borderBottom: '1px solid ' + COLORS.line
      }
    },
      h('div', {
        style: {
          color: COLORS.bronzeLight,
          fontSize: 10,
          fontWeight: 800,
          letterSpacing: .5,
          marginBottom: 5
        }
      }, label),
      h('div', {
        style: {
          color: COLORS.marbleDim,
          fontSize: 12.5,
          lineHeight: 1.6
        }
      }, text)
    );
    return h('div', { style: card },
      h(SectionTitle, {
        num: '1',
        title: "Today’s focus",
        subtitle: "Goal · pattern · contrast · nuance · quick check"
      }),
      block("WHAT YOU’LL PRACTICE", wkg.goal),
      block("THE PATTERN", wkg.base),
      block("CONTRAST AND TECHNIQUE", [wkg.contrast, wkg.tip].filter(Boolean).join(' ')),
      block("A CLOSER LOOK", wkg.deepen),
      h('details', {
        style: {
          marginTop: 12,
          border: '1px solid ' + COLORS.line,
          borderRadius: 10,
          padding: '11px 12px'
        }
      },
        h('summary', {
          style: {
            color: COLORS.marble,
            cursor: 'pointer',
            fontSize: 12.5,
            fontWeight: 700
          }
        }, "Quick check"),
        h('div', {
          style: {
            color: COLORS.marbleDim,
            fontSize: 12,
            lineHeight: 1.55,
            marginTop: 10
          }
        }, wkg.checkPrompt),
        h('div', {
          style: {
            color: COLORS.bronzeLight,
            fontSize: 11.5,
            lineHeight: 1.55,
            marginTop: 9
          }
        }, "Why it works — " + wkg.checkAnswer)
      )
    );
  }

  function ReadingDraft({lesson,q,i,rate}) {
    const storageKey = 'staystoic_c1_reading_draft_'+lesson.day+'_'+i;
    const [value,setValue]=useState(()=>readJSON(storageKey,''));
    return h('div',null,
      h('textarea',{value,lang:'en',rows:2,'aria-label':q,placeholder:'Write your answer in English…',
        style:{display:'block',width:'100%',boxSizing:'border-box',marginTop:8,background:COLORS.bg,
          color:COLORS.marble,border:'1px solid '+COLORS.line,padding:10,borderRadius:10,fontSize:16,lineHeight:1.45},
        onChange:e=>{setValue(e.target.value);writeJSON(storageKey,e.target.value);}}),
      w.StoicWritingCoach && h(w.StoicWritingCoach,{module:2,field:'Reading response '+(i+1),
        answer:value,task:q,context:lesson.reading,rate}));
  }

  function C1Lesson({ lesson, meta, progress, onSaveDraft, onComplete }) {
    const [rate, setLocalRate] = useState(currentRate());
    const [status, setStatus] = useState('');
    const done = meta.completedDays?.includes(lesson.day);
    const draft = progress?.[lesson.day]?.oralDraft || '';

    const changeRate = n => {
      const next = setRate(n);
      setLocalRate(next);
    };

    return h('div', null,
      h('div', {
        style: {
          color: COLORS.bronzeLight,
          fontSize: 10.5,
          fontWeight: 800,
          letterSpacing: 1.1,
          marginBottom: 6
        }
      }, "DAY " + lesson.day + ' · C1'),
      h('div', {
        style: {
          color: COLORS.marble,
          fontFamily: serif,
          fontSize: 29,
          lineHeight: 1.12,
          marginBottom: 6
        }
      }, lesson.title),
      h('div', {
        style: {
          color: COLORS.marbleDim,
          fontSize: 12,
          lineHeight: 1.55,
          marginBottom: 16
        }
      }, lesson.focus),
      h(C1Moment, { day: lesson.day }),
      h('p',{style:{color:COLORS.bronzeLight,fontSize:14}},"Assessment · 85% to pass"+(lesson.day%7===0?" · Weekly exam":'')),
      h(WorkingCard, { lesson }),

      h('div', { style: card },
        h(SectionTitle, { num: '2', title: "Model sentences", subtitle: "Form, meaning and nuance in context." }),
        (lesson.models || []).map((text, i) => h('div', {
          key: i,
          style: {
            display: 'flex',
            gap: 9,
            alignItems: 'flex-start',
            padding: '10px 0',
            borderBottom: i < lesson.models.length - 1 ? '1px solid ' + COLORS.line : 'none'
          }
        },
          h('div', {
            style: {
              flex: 1,
              color: COLORS.marble,
              fontFamily: serif,
              fontSize: 14.5,
              lineHeight: 1.55
            }
          }, text),
          h(AudioButton, { text, rate, status: setStatus })
        )),
        (lesson.sourceExamples || []).length > 0 && h('details', {
          style: {
            marginTop: 12,
            borderTop: '1px solid ' + COLORS.line,
            paddingTop: 10
          }
        },
          h('summary', {
            style: {
              color: COLORS.bronzeLight,
              cursor: 'pointer',
              fontSize: 11.5
            }
          }, "More C1 examples (" + lesson.sourceExamples.length + ')'),
          h('div', { style: { marginTop: 8 } },
            lesson.sourceExamples.map((x, i) => h('div', {
              key: i,
              style: {
                color: COLORS.marbleDim,
                fontSize: 11.5,
                lineHeight: 1.55,
                padding: '7px 0',
                borderBottom: i < lesson.sourceExamples.length - 1 ? '1px solid ' + COLORS.line : 'none'
              }
            }, x))
          )
        )
      ),

      h('div', { style: card },
        h(SectionTitle, { num: '3', title: 'Shadowing', subtitle: "Three rounds to practice meaning, phrasing and rhythm." }),
        [
          ["Round 1 · Listen", "Listen without repeating. Identify the speaker’s intent, stressed words and reduced sounds."],
          ["Round 2 · Phrasing", "Repeat in meaningful chunks. Match the intonation and link the sounds."],
          ["Round 3 · Natural rhythm", "Speak along with the full recording. Keep your words clear as you pick up speed."]
        ].map((r, idx) => h('div', {
          key: idx,
          style: {
            padding: '11px 0',
            borderBottom: idx < 2 ? '1px solid ' + COLORS.line : 'none'
          }
        },
          h('div', {
            style: {
              color: COLORS.marble,
              fontSize: 12.5,
              fontWeight: 700,
              marginBottom: 4
            }
          }, r[0]),
          h('div', {
            style: {
              color: COLORS.marbleDim,
              fontSize: 11.5,
              lineHeight: 1.5,
              marginBottom: 8
            }
          }, r[1]),
          idx < (lesson.shadowing || []).length && h('div', {
            style: {
              display: 'flex',
              gap: 8,
              alignItems: 'center'
            }
          },
            h('div', {
              style: {
                flex: 1,
                color: COLORS.marble,
                fontFamily: serif,
                fontSize: 13.5,
                lineHeight: 1.5
              }
            }, lesson.shadowing[idx]),
            h(AudioButton, { text: lesson.shadowing[idx], rate, status: setStatus })
          )
        ))
      ),

      h('div', { style: card },
        h(SectionTitle, { num: '4', title: "Deep reading", subtitle: "Comprehension, evidence and inference." }),
        h('div', {
          style: {
            color: COLORS.marble,
            fontFamily: serif,
            fontSize: 14,
            lineHeight: 1.7,
            marginBottom: 12
          }
        }, lesson.reading),
        h('button', {
          onClick: () => c1Speak(lesson.reading, rate, setStatus),
          style: { ...ghost, color: COLORS.bronzeLight, marginBottom: 12 }
        }, "🔊 Listen to the passage"),
        h('div', {
          style: {
            color: COLORS.bronzeLight,
            fontSize: 10,
            fontWeight: 800,
            letterSpacing: .7,
            marginBottom: 7
          }
        }, "QUESTIONS"),
        (lesson.questions || []).map((q, i) => h('div', {
          key: i,
          style: {
            color: COLORS.marbleDim,
            fontSize: 12,
            lineHeight: 1.55,
            padding: '6px 0'
          }
        },
          h('div', null, (i + 1) + '. ' + q),
          h(ReadingDraft,{key:lesson.day+'_'+i,lesson,q,i,rate}),
          lesson.readingAnswers?.[i] && h('details', { style: { marginTop: 7 } },
            h('summary', { style: { cursor: 'pointer', color: COLORS.bronzeLight } }, "Show sample answer"),
            h('p', { lang: 'en', style: { color: COLORS.marble, margin: '8px 0 4px' } }, lesson.readingAnswers[i].answer),
            h('p', { style: { margin: '0 0 6px' } }, "Textual evidence — " + lesson.readingAnswers[i].evidence)
          )
        ))
      ),

      h('div', { style: card },
        h(SectionTitle, { num: '5', title: "Speaking challenge", subtitle: "Answer, qualify your point and rephrase it." }),
        h('div', {
          style: {
            color: COLORS.marble,
            fontSize: 12.5,
            lineHeight: 1.6,
            marginBottom: 10
          }
        }, lesson.oralChallenge),
        h('textarea', {
          value: draft,
          onChange: e => onSaveDraft(e.target.value),
          placeholder: "Optional draft before you speak…",
          style: {
            width: '100%',
            minHeight: 92,
            resize: 'vertical',
            background: COLORS.bg,
            color: COLORS.marble,
            border: '1px solid ' + COLORS.line,
            borderRadius: 10,
            padding: 11,
            fontSize: 12.5,
            lineHeight: 1.5,
            outline: 'none'
          }
        }),
        w.StoicWritingCoach && h(w.StoicWritingCoach,{module:2,field:'Spoken response draft',answer:draft,
          task:lesson.oralChallenge,context:lesson.reading,rate})
      ),

      h('div', { style: card },
        h(SectionTitle, { num: '6', title: "Audio speed", subtitle: "Slow the audio down for practice, then return to a natural pace." }),
        h('div', {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0,1fr))',
            gap: 7,
            marginBottom: 11
          }
        },
          [0.75, 0.9, 1, 1.15].map(n => h('button', {
            key: n,
            onClick: () => changeRate(n),
            style: {
              ...ghost,
              minWidth: 0,
              padding: '8px 4px',
              color: Math.abs(rate - n) < .001 ? COLORS.marble : COLORS.marbleDim,
              background: Math.abs(rate - n) < .001 ? COLORS.bronze : 'transparent',
              borderColor: Math.abs(rate - n) < .001 ? COLORS.bronzeLight : COLORS.line
            }
          }, n + '×'))
        ),
        h('button', {
          onClick: () => {
            const lines = (lesson.shadowing || []).filter(Boolean);
            if (!lines.length || !lines.every(line => w.StoicAudio?.hasSavedAudio?.(line))) {
              c1Speak(lines.join(' '), rate, setStatus);
              return;
            }
            const next = i => {
              if (i >= lines.length) return;
              w.StoicAudio.speakSavedOnly(lines[i], rate, message => {
                setStatus(message);
                if (message === "Playback complete.") next(i + 1);
              });
            };
            next(0);
          },
          style: primary(COLORS.bronze)
        }, "🔊 Play the full practice set"),
        status && h('div', {
          style: {
            color: COLORS.marbleDim,
            fontSize: 10.5,
            lineHeight: 1.4,
            marginTop: 8
          }
        }, status)
      ),

      h(w.StoicGrades.Gate,{key:lesson.day,course:'c1',day:lesson.day,lesson,done,complete:onComplete})
    );
  }

  function C1App() {
    const course = w.C1_COURSE;
    const [meta, setMeta] = useState(() => readJSON(C1_META_KEY, defaultC1Meta()));
    const [progress, setProgress] = useState(() => readJSON(C1_PROGRESS_KEY, {}));
    const [view, setView] = useState('home');
    const [activeDay, setActiveDay] = useState(meta.day || 1);

    useEffect(() => { try { w.StoicAudio?.stop?.(); } catch {}   w.resetStayStoicScroll();
    }, [view, activeDay]);

    if (!course?.days?.length) {
      return h('div', {
        style: {
          minHeight: '100vh',
          background: COLORS.bg,
          color: COLORS.marble,
          padding: 24,
          fontFamily: sans
        }
      }, "Couldn’t load the C1 lessons.");
    }

    const total = course.totalDays;
    const lesson = course.days[Math.max(0, Math.min(total - 1, activeDay - 1))];

    const saveMeta = next => {
      setMeta(next);
      writeJSON(C1_META_KEY, next);
    };
    const saveProgress = next => {
      setProgress(next);
      writeJSON(C1_PROGRESS_KEY, next);
    };
    const openDay = d => {
      setActiveDay(Math.max(1, Math.min(total, d)));
      setView('day');
    };
    const saveDraft = value => {
      saveProgress({
        ...progress,
        [activeDay]: {
          ...(progress[activeDay] || {}),
          oralDraft: value
        }
      });
    };
    const complete = () => {
      const already = meta.completedDays?.includes(activeDay);
      if (already || !w.StoicGrades.passed('c1',activeDay)) return;
      const completedDays = [...(meta.completedDays || []), activeDay].sort((a,b)=>a-b);
      const isSequential = activeDay === meta.day;
      const nextDay = isSequential || completedDays.includes(meta.day) ? w.StoicGrades.courseNext(activeDay,total,completedDays) : meta.day;
      const streak = isSequential
        ? (meta.lastCompletedDay === activeDay - 1 || activeDay === 1 ? (meta.streak || 0) + 1 : 1)
        : meta.streak || 0;
      saveMeta({
        ...meta,
        day: nextDay,
        lastMarkedDay: activeDay,
        lastCompletedDay: Math.max(meta.lastCompletedDay || 0, activeDay),
        streak,
        completedDays
      });
      setView('home');
    };

    return h('div', {
      style: {
        minHeight: '100vh',
        background: COLORS.bg,
        color: COLORS.marble,
        fontFamily: sans
      }
    },
      h('div', {
        style: {
          maxWidth: 520,
          margin: '0 auto',
          padding: '22px 18px 42px'
        }
      },
        view === 'home' && h(C1Home, {
          meta,
          onOpenDay: () => openDay(meta.day),
          onCalendar: () => setView('calendar')
        }),
        view === 'calendar' && h(React.Fragment, null,
          h('button', {
            onClick: () => setView('home'),
            style: { ...ghost, marginBottom: 16 }
          }, "‹ Back"),
          h(C1Calendar, { meta, onPick: openDay })
        ),
        view === 'day' && h(React.Fragment, null,
          h('button', {
            onClick: () => setView('home'),
            style: { ...ghost, marginBottom: 16 }
          }, "‹ C1 home"),
          h(C1Lesson, {
            lesson,
            meta,
            progress,
            onSaveDraft: saveDraft,
            onComplete: complete
          })
        )
      )
    );
  }

  w.resetStayStoicScroll = () => {
    const content = document.getElementById('module-scroll');
    if (content) content.scrollTop = 0;
  };

  function StayStoicShell() {
    const [moduleId, setModuleId] = useState(null);
    useEffect(w.resetStayStoicScroll, [moduleId]);

    const titles = {
      path:'The Stoic & The Prince', english: 'English My Way',
      c1: 'My Way to C1',
      amazon: 'My Way Up at Amazon', peak:'My Way Up at Amazon: Peak Season'
    };
    const apps = { path:w.StoicPath, english: w.StayStoicApp, c1: C1App, amazon: w.StayStoicAmazonApp, peak:w.StayStoicPeakApp };
    const Module = apps[moduleId];
    return h('div', { className:'app-frame' },
      h('div', { className:'system-status-area', 'aria-hidden':true }),
      moduleId && h(ModuleTopBar, {
        title: titles[moduleId],
        english: moduleId==='peak',
        onModules: () => {
          try { w.StoicAudio?.stop?.(); } catch {}
          setModuleId(null);
        }
      }),
      h('main', { id:'module-scroll', className:'module-content' },
        !moduleId ? h(ModuleHub, { onSelect:setModuleId }) :
          Module ? h(Module) : h('div', {
            style:{ color:COLORS.marble, padding:24, fontFamily:sans }
          }, "Loading " + titles[moduleId] + '…')
      ),
      w.StoicBridge && h(w.StoicBridge,{key:moduleId})
    );
  }

  w.StayStoicModuleKeys = {
    english: { meta: LEGACY_META_KEY, progress: 'staystoic_progress_v4' },
    c1: { meta: C1_META_KEY, progress: C1_PROGRESS_KEY },
    amazon: { meta: AMAZON_META_KEY, progress: AMAZON_PROGRESS_KEY }
  };
  w.StayStoicShell = StayStoicShell;
})(window);
