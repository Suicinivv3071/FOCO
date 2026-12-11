package io.github.suicinivv3071.foco;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.app.ActivityManager;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

/**
 * Casca Android do Foco: abre o site publicado (sempre a versão mais nova; o
 * service worker do próprio site guarda uma cópia para usar sem internet) e
 * liga recursos do celular que o navegador não dá: notificações e alarme do
 * fim do foco, tela ligada, tela cheia nos jogos e fixar o app no Modo trava.
 */
public class MainActivity extends Activity {
    static final String HOST = "suicinivv3071.github.io";
    static final String HOME = "https://" + HOST + "/FOCO/index.html#foco";
    private static final int REQ_NOTIF = 7;

    private WebView web;
    private FrameLayout root;
    private View fsView;
    private WebChromeClient.CustomViewCallback fsCallback;
    private boolean offlineShown = false;
    static volatile MainActivity current;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        current = this;
        Notifier.createChannel(this);

        root = new FrameLayout(this);
        root.setBackgroundColor(Color.TRANSPARENT);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        setContentView(root);

        if ((getResources().getConfiguration().uiMode & android.content.res.Configuration.UI_MODE_NIGHT_MASK)
                == android.content.res.Configuration.UI_MODE_NIGHT_YES) web.setBackgroundColor(Color.BLACK);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        if (Build.VERSION.SDK_INT >= 26) s.setSafeBrowsingEnabled(true);
        s.setSupportZoom(false);
        s.setUserAgentString(s.getUserAgentString() + " FocoAndroid/1");
        web.addJavascriptInterface(new Bridge(), "FocoAndroid");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest req) {
                Uri u = req.getUrl();
                if ("https".equals(u.getScheme()) && HOST.equalsIgnoreCase(u.getHost())) return false;
                try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception ignored) { }
                return true;
            }

            @Override
            public void onPageFinished(WebView v, String url) { flushCommands(); }

            @Override
            public void onReceivedError(WebView v, WebResourceRequest req, WebResourceError err) {
                if (req.isForMainFrame() && !offlineShown) {
                    offlineShown = true;
                    v.loadDataWithBaseURL(null, OFFLINE_HTML, "text/html", "utf-8", null);
                }
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (fsView != null) { callback.onCustomViewHidden(); return; }
                fsView = view;
                fsCallback = callback;
                view.setBackgroundColor(Color.BLACK);
                root.addView(view, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
                hideBars(true);
            }

            @Override
            public void onHideCustomView() {
                if (fsView == null) return;
                root.removeView(fsView);
                fsView = null;
                if (fsCallback != null) fsCallback.onCustomViewHidden();
                fsCallback = null;
                hideBars(false);
            }
        });

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(HOME);
    }

    private static final String OFFLINE_HTML =
        "<html><head><meta name='viewport' content='width=device-width,initial-scale=1'></head>" +
        "<body style='font-family:sans-serif;text-align:center;padding:60px 24px;color:#333'>" +
        "<h2 style='color:#e8432e'>Sem internet</h2>" +
        "<p>Na primeira vez o Foco precisa de internet para baixar o app. Depois ele abre mesmo offline.</p>" +
        "<button style='background:#e8432e;color:#fff;border:0;border-radius:12px;padding:14px 28px;font-size:17px' " +
        "onclick='FocoAndroid.retry()'>Tentar de novo</button></body></html>";

    private void hideBars(boolean on) {
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            if (on) {
                c.hide(WindowInsets.Type.systemBars());
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
            } else {
                c.show(WindowInsets.Type.systemBars());
            }
        } else {
            View d = getWindow().getDecorView();
            d.setSystemUiVisibility(on
                ? View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                    | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                : 0);
        }
    }

    private void setBars(String top, String bottom, boolean topLight, boolean bottomLight) {
        try {
            getWindow().setStatusBarColor(Color.parseColor(top));
            getWindow().setNavigationBarColor(Color.parseColor(bottom));
            root.setBackgroundColor(Color.parseColor(bottom));
        } catch (Exception e) { return; }
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            int both = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
            int v = (topLight ? WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS : 0)
                | (bottomLight ? WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS : 0);
            c.setSystemBarsAppearance(v, both);
        } else if (Build.VERSION.SDK_INT >= 23) {
            View d = getWindow().getDecorView();
            int f = d.getSystemUiVisibility() & ~View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (topLight) f |= View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR;
            if (Build.VERSION.SDK_INT >= 26) {
                f &= ~View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
                if (bottomLight) f |= View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            }
            d.setSystemUiVisibility(f);
        }
    }

    @Override
    public void onBackPressed() {
        if (fsView != null) { web.evaluateJavascript("document.exitFullscreen&&document.exitFullscreen()", null); return; }
        if (web.canGoBack()) { web.goBack(); return; }
        moveTaskToBack(true);
    }

    @Override
    protected void onPause() { super.onPause(); web.onPause(); }

    @Override
    protected void onResume() {
        super.onResume();
        web.onResume();
        flushCommands();
        if (fsView != null) hideBars(true);
    }

    @Override
    protected void onDestroy() {
        if (current == this) current = null;
        super.onDestroy();
    }

    /** Aplica no site o que foi apertado na notificação (Pausar/Continuar). */
    void flushCommands() {
        final String js = Ticker.queueScript(this);
        if (js == null || web == null) return;
        web.evaluateJavascript(js, r -> { if ("true".equals(r)) Ticker.clearQueue(this, js); });
    }

    @Override
    protected void onSaveInstanceState(Bundle out) { super.onSaveInstanceState(out); web.saveState(out); }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] res) {
        super.onRequestPermissionsResult(code, perms, res);
        if (code == REQ_NOTIF) {
            Ticker.apply(this, Ticker.state(this));
            final String r = permissionState();
            web.evaluateJavascript("window.__focoPermCb&&window.__focoPermCb('" + r + "')", null);
        }
    }

    String permissionState() {
        if (!Notifier.enabled(this)) return Build.VERSION.SDK_INT >= 33
            && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
            && !asked() ? "default" : "denied";
        return "granted";
    }

    private boolean asked() { return getPreferences(MODE_PRIVATE).getBoolean("asked", false); }

    private boolean pinned() {
        ActivityManager am = (ActivityManager) getSystemService(Context.ACTIVITY_SERVICE);
        return am != null && am.getLockTaskModeState() != ActivityManager.LOCK_TASK_MODE_NONE;
    }

    /** Funções que o site chama quando está dentro do app (window.FocoAndroid). */
    class Bridge {
        @JavascriptInterface public String version() { return "4"; }

        @JavascriptInterface public String permission() { return permissionState(); }

        @JavascriptInterface public void requestPermission() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT >= 33 && !Notifier.enabled(MainActivity.this)) {
                    getPreferences(MODE_PRIVATE).edit().putBoolean("asked", true).apply();
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQ_NOTIF);
                } else {
                    onRequestPermissionsResult(REQ_NOTIF, new String[0], new int[0]);
                }
            });
        }

        @JavascriptInterface public void notify(String title, String body) {
            Notifier.show(MainActivity.this, title, body);
        }

        /** Agenda o aviso do fim do foco mesmo com o app fechado ou a tela apagada. */
        @JavascriptInterface public void schedule(double whenMs, String title, String body) {
            Notifier.schedule(MainActivity.this, (long) whenMs, title, body);
        }

        @JavascriptInterface public void cancel() { Notifier.cancel(MainActivity.this); }

        /** Cor das barras do Android (de cima e de baixo) igual ao tema do app. */
        @JavascriptInterface public void bars(String top, String bottom, boolean topLight, boolean bottomLight) {
            runOnUiThread(() -> setBars(top, bottom, topLight, bottomLight));
        }

        /** Estado do relógio (JSON) para o cronômetro na barra de notificação. */
        @JavascriptInterface public void timer(String json) { Ticker.fromWeb(MainActivity.this, json); }

        @JavascriptInterface public void keepOn(boolean on) {
            runOnUiThread(() -> {
                if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
                else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
            });
        }

        /** Modo trava: fixa o app na tela (o Android pede confirmação na primeira vez). */
        @JavascriptInterface public void pin(boolean on) {
            runOnUiThread(() -> {
                try {
                    if (on && !pinned()) startLockTask();
                    else if (!on && pinned()) stopLockTask();
                } catch (Exception ignored) { }
            });
        }

        @JavascriptInterface public boolean isPinned() { return pinned(); }

        @JavascriptInterface public void retry() {
            runOnUiThread(() -> { offlineShown = false; web.loadUrl(HOME); });
        }
    }
}
