package com.agolden.meme;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.database.Cursor;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.MimeTypeMap;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class MainActivity extends Activity {
    private static final String APP = "aGoldenMeme";
    private static final String RELEASES = "https://api.github.com/repos/SirGoldenTaco/agoldenmeme-public/releases/latest";
    private static final String APK_NAME = APP + ".apk";
    private static final String SHARED_HOST = "agolden.shared";
    private static final String FETCH_HOST = "agolden.fetch";
    private static final int PICK = 41;

    private WebView web;
    private volatile String apkAssetUrl;
    private ValueCallback<Uri[]> pickCallback;
    private final List<Uri> shared = new ArrayList<>();
    private boolean pageReady = false;
    /** A normal desktop browser, so sites and search engines answer the way they do in one (🔍 Sharper copy). */
    private static final String UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
    private static final java.util.regex.Pattern PRIVATE_HOST = java.util.regex.Pattern.compile("^(localhost|.*\\.local|.*\\.lan|.*\\.internal|0\\.0\\.0\\.0|127\\..*|10\\..*|192\\.168\\..*|169\\.254\\..*|172\\.(1[6-9]|2\\d|3[01])\\..*|\\[.*)$", java.util.regex.Pattern.CASE_INSENSITIVE);
    private static final java.util.regex.Pattern BLOCK = java.util.regex.Pattern.compile("captcha|are you a robot|not a robot|unusual traffic|verify you are human|checking your browser|just a moment|access denied|too many requests", java.util.regex.Pattern.CASE_INSENSITIVE);
    private final Map<String, WebView> engines = new HashMap<>();
    private final android.os.Handler ui = new android.os.Handler(android.os.Looper.getMainLooper());
    private String harvestJs = "", postJs = "";

    private static boolean publicUrl(URL u) {
        String h = u.getHost();
        return ("https".equals(u.getProtocol()) || "http".equals(u.getProtocol())) && h != null && h.contains(".") && !PRIVATE_HOST.matcher(h).matches();
    }
    private String asset(String name) {
        try (InputStream in = getAssets().open(name)) { return readAll(in); } catch (Exception e) { return ""; }
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        web.setBackgroundColor(0xFF000000);
        web.addJavascriptInterface(new Danger(this, web), "AGDanger");      // Settings → Danger zone (reset / uninstall)
        web.addJavascriptInterface(new Vault(this, web), "agVault");        // secrets (keys, tokens) encrypted with the Android Keystore; the page uses window.agVault
        web.addJavascriptInterface(new Bridge(), "AndroidNative");
        web.addJavascriptInterface(new SaveDir.Bridge(this, web, APP), "AGSaveDir");      // Settings → Where files are saved
        // the page says which theme is on (Dark, Light, AMOLED) and its background colour: the phone's bars match it
        web.addJavascriptInterface(new Object() {
            @android.webkit.JavascriptInterface public void theme(String s) { runOnUiThread(() -> agBars(s)); }
        }, "agAndroid");
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return openExternal(request.getUrl().toString());
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                Map<String, String> h = new HashMap<>();
                h.put("Access-Control-Allow-Origin", "*");
                if (FETCH_HOST.equals(u.getHost()) && u.getPath() != null && u.getPath().matches("/ort/[A-Za-z0-9._-]+")) {
                    // the AI engine is part of the app (assets/ort): handed over from the app itself, nothing is downloaded for it
                    String n = u.getPath().substring(5);
                    try {
                        return new WebResourceResponse(n.endsWith(".wasm") ? "application/wasm" : "text/javascript", null, 200, "OK", h, MainActivity.this.getAssets().open("ort/" + n));
                    } catch (Exception e) {
                        return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", h, new java.io.ByteArrayInputStream(new byte[0]));
                    }
                }
                if (FETCH_HOST.equals(u.getHost()) && "1".equals(u.getQueryParameter("web"))) {
                    // 🔍 Sharper copy: pictures and pages the search needs, fetched here so the page may read them (public web addresses only)
                    h.put("Access-Control-Expose-Headers", "X-Final-Url");
                    try {
                        URL target = new URL(String.valueOf(u.getQueryParameter("u")));
                        String ref = u.getQueryParameter("r"), accept = u.getQueryParameter("a");
                        HttpURLConnection c = null;
                        int code = 0;
                        for (int hop = 0; hop < 6; hop++) {
                            if (!publicUrl(target)) return new WebResourceResponse("text/plain", "utf-8", 403, "Not allowed", h, new java.io.ByteArrayInputStream(new byte[0]));
                            c = (HttpURLConnection) target.openConnection();
                            c.setInstanceFollowRedirects(false);
                            c.setConnectTimeout(12000);
                            c.setReadTimeout(20000);
                            c.setRequestProperty("User-Agent", UA);
                            c.setRequestProperty("Accept", accept != null && !accept.isEmpty() ? accept : "image/avif,image/webp,image/apng,image/*,*/*;q=0.8");
                            c.setRequestProperty("Accept-Language", "en-US,en;q=0.9");
                            if (ref != null && ref.startsWith("http")) c.setRequestProperty("Referer", ref);
                            code = c.getResponseCode();
                            if (code >= 300 && code < 400) {
                                String loc = c.getHeaderField("Location");
                                c.disconnect();
                                if (loc == null) break;
                                target = new URL(target, loc);
                                continue;
                            }
                            break;
                        }
                        h.put("X-Final-Url", target.toString());
                        if (c == null || code != 200) {
                            if (c != null) c.disconnect();
                            return new WebResourceResponse("text/plain", "utf-8", code >= 400 && code < 600 ? code : 502, "Error", h, new java.io.ByteArrayInputStream(new byte[0]));
                        }
                        String type = c.getContentType();
                        if (type == null) type = "application/octet-stream";
                        if (type.contains(";")) type = type.substring(0, type.indexOf(';')).trim();
                        return new WebResourceResponse(type, null, 200, "OK", h, c.getInputStream());
                    } catch (Exception e) {
                        return new WebResourceResponse("text/plain", "utf-8", 502, "Bad gateway", h, new java.io.ByteArrayInputStream(new byte[0]));
                    }
                }
                if (FETCH_HOST.equals(u.getHost())) {
                    // meme templates: fetched here so the page may draw them (only from the template site)
                    try {
                        URL target = new URL(String.valueOf(u.getQueryParameter("u")));
                        String host = target.getHost();
                        if (!"https".equals(target.getProtocol()) || !(host.equals("api.imgflip.com") || host.equals("i.imgflip.com") || (host.equals("imgflip.com") && "/memesearch".equals(target.getPath()))))
                            return new WebResourceResponse("text/plain", "utf-8", 403, "Not allowed", h, null);
                        HttpURLConnection c = (HttpURLConnection) target.openConnection();
                        c.setConnectTimeout(15000);
                        c.setReadTimeout(30000);
                        c.setRequestProperty("User-Agent", "aGoldenMeme");
                        int code = c.getResponseCode();
                        if (code != 200) { c.disconnect(); return new WebResourceResponse("text/plain", "utf-8", 502, "Bad gateway", h, null); }
                        String type = c.getContentType();
                        if (type == null) type = "application/octet-stream";
                        if (type.contains(";")) type = type.substring(0, type.indexOf(';')).trim();
                        h.put("Cache-Control", "max-age=86400");
                        return new WebResourceResponse(type, null, 200, "OK", h, c.getInputStream());
                    } catch (Exception e) {
                        return new WebResourceResponse("text/plain", "utf-8", 502, "Bad gateway", h, null);
                    }
                }
                if (!SHARED_HOST.equals(u.getHost())) return null;
                try {
                    int i = Integer.parseInt(u.getLastPathSegment());
                    Uri file;
                    synchronized (shared) { file = shared.get(i); }
                    InputStream in = getContentResolver().openInputStream(file);
                    String mime = getContentResolver().getType(file);
                    return new WebResourceResponse(mime == null ? "application/octet-stream" : mime, null, 200, "OK", h, in);
                } catch (Exception e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not found", h, null);
                }
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                pageReady = true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (pickCallback != null) pickCallback.onReceiveValue(null);
                pickCallback = cb;
                Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                String[] types = params.getAcceptTypes();
                List<String> mimes = new ArrayList<>();
                if (types != null) for (String t : types) {
                    for (String one : t.split(",")) {
                        one = one.trim();
                        if (one.isEmpty()) continue;
                        if (one.startsWith(".")) {
                            String m = MimeTypeMap.getSingleton().getMimeTypeFromExtension(one.substring(1));
                            if (m != null) mimes.add(m);
                        } else mimes.add(one);
                    }
                }
                if (!mimes.isEmpty()) i.putExtra(Intent.EXTRA_MIME_TYPES, mimes.toArray(new String[0]));
                if (params.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                try {
                    startActivityForResult(i, PICK);
                } catch (Exception e) {
                    pickCallback = null;
                    return false;
                }
                return true;
            }
        });
        setContentView(web);
        takeShared(getIntent());
        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl("file:///android_asset/index.html");
        harvestJs = asset("harvest.js");
        postJs = asset("post.js").trim();
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        if (takeShared(intent) && pageReady) js("window.__sharedArrived&&window.__sharedArrived()");
    }

    /** Files shared from another app ("Share → aGolden…"). */
    private boolean takeShared(Intent intent) {
        if (intent == null) return false;
        List<Uri> got = new ArrayList<>();
        String a = intent.getAction();
        try {
            if (Intent.ACTION_SEND.equals(a)) {
                Uri u = intent.getParcelableExtra(Intent.EXTRA_STREAM);
                if (u != null) got.add(u);
                else {
                    CharSequence text = intent.getCharSequenceExtra(Intent.EXTRA_TEXT);
                    if (text != null) {
                        final String t = text.toString();
                        runOnUiThread(() -> web.postDelayed(() -> js("window.__sharedText&&window.__sharedText(" + JSONObject.quote(t) + ")"), pageReady ? 0 : 1500));
                    }
                }
            } else if (Intent.ACTION_SEND_MULTIPLE.equals(a)) {
                ArrayList<Uri> list = intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
                if (list != null) got.addAll(list);
            } else if (Intent.ACTION_VIEW.equals(a) && intent.getData() != null) {
                got.add(intent.getData());
            }
        } catch (Exception ignored) {
        }
        if (got.isEmpty()) return false;
        synchronized (shared) { shared.addAll(got); }
        return true;
    }

    private String nameOf(Uri u) {
        try (Cursor c = getContentResolver().query(u, new String[]{OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE}, null, null, null)) {
            if (c != null && c.moveToFirst()) {
                String n = c.getString(0);
                if (n != null) return n;
            }
        } catch (Exception ignored) {
        }
        String p = u.getLastPathSegment();
        return p == null ? "file" : p.replaceAll(".*/", "");
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == PICK) {
            Uri[] out = null;
            if (resultCode == RESULT_OK && data != null) {
                if (data.getClipData() != null) {
                    int n = data.getClipData().getItemCount();
                    out = new Uri[n];
                    for (int i = 0; i < n; i++) out[i] = data.getClipData().getItemAt(i).getUri();
                } else if (data.getData() != null) out = new Uri[]{data.getData()};
            }
            if (pickCallback != null) pickCallback.onReceiveValue(out);
            pickCallback = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    private boolean openExternal(String url) {
        if (url.startsWith("http://") || url.startsWith("https://")) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)));
            } catch (Exception ignored) {
            }
            return true;
        }
        return false;
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        web.saveState(outState);
    }

    private void js(final String code) {
        runOnUiThread(() -> web.evaluateJavascript(code, null));
    }

    /** Back: the page gets it first (leaves the editor, asking twice when the meme isn't saved); otherwise Android's usual. */
    @Override
    public void onBackPressed() {
        // Back, the same in every aGolden app: close the inner screen that's open, otherwise go to the first tab,
        // otherwise leave the app (it keeps running in the background, like Home)
        if (web == null) { super.onBackPressed(); return; }
        web.evaluateJavascript("(function(){try{return !!((window.goBack&&window.goBack())||(window.agBack&&window.agBack()));}catch(e){return false;}})()", v -> {
            if (!"true".equals(v)) { try { moveTaskToBack(true); } catch (Exception e) { finish(); } }
        });
    }

    private void callback(final String id, final boolean ok, final String text) {
        js("window.__nativeCb&&window.__nativeCb(" + JSONObject.quote(id) + "," + ok + "," + JSONObject.quote(text == null ? "" : text) + ")");
    }

    private static String readAll(InputStream in) throws Exception {
        StringBuilder sb = new StringBuilder();
        try (BufferedReader r = new BufferedReader(new InputStreamReader(in, StandardCharsets.UTF_8))) {
            char[] buf = new char[8192];
            int n;
            while ((n = r.read(buf)) != -1) sb.append(buf, 0, n);
        }
        return sb.toString();
    }

    private HttpURLConnection github(String url, String accept) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(15000);
        c.setReadTimeout(30000);
        c.setInstanceFollowRedirects(false);
        c.setRequestProperty("Accept", accept);
        c.setRequestProperty("User-Agent", APP + "-Android");
        c.setRequestProperty("X-GitHub-Api-Version", "2022-11-28");
        if (!BuildConfig.UPDATE_TOKEN.isEmpty()) c.setRequestProperty("Authorization", "Bearer " + BuildConfig.UPDATE_TOKEN);
        return c;
    }

    private static int[] parts(String v) {
        String[] p = v.replaceFirst("^v", "").split("\\.");
        int[] out = new int[3];
        for (int i = 0; i < 3 && i < p.length; i++) {
            try {
                out[i] = Integer.parseInt(p[i].replaceAll("[^0-9].*$", ""));
            } catch (Exception ignored) {
            }
        }
        return out;
    }

    private static boolean newer(String a, String b) {
        int[] x = parts(a), y = parts(b);
        for (int i = 0; i < 3; i++) if (x[i] != y[i]) return x[i] > y[i];
        return false;
    }

    private static String cleanName(String n) {
        n = n == null ? "file" : n.replaceAll("[\\\\/:*?\"<>|\\x00-\\x1f]", "_");
        if (n.length() > 180) n = n.substring(n.length() - 180);
        return n.isEmpty() ? "file" : n;
    }

    /* ---- search engines: each one loads in its own hidden browser view, the picture is handed to it the way its own
       page would, and every web address on the results page is collected (the page then checks which are the same
       picture). engineShow puts that view on screen, to answer an "are you a robot" check or to look at the results. */
    private WebView engineView(String id) {
        WebView w = engines.get(id);
        if (w != null) return w;
        w = new WebView(this);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setUserAgentString(UA);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setSupportZoom(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        try { android.webkit.CookieManager.getInstance().setAcceptThirdPartyCookies(w, true); } catch (Exception ignored) { }
        w.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                String u = request.getUrl().toString();
                return !(u.startsWith("http://") || u.startsWith("https://"));      // stays in this view; app links (intent:, market:) go nowhere
            }
        });
        w.measure(android.view.View.MeasureSpec.makeMeasureSpec(1280, android.view.View.MeasureSpec.EXACTLY), android.view.View.MeasureSpec.makeMeasureSpec(1800, android.view.View.MeasureSpec.EXACTLY));
        w.layout(0, 0, 1280, 1800);
        engines.put(id, w);
        return w;
    }

    private void engineRead(final String id, final WebView w, final String cb, final long t0, final long wait, final int[] last, final String[] lastHref, final String[] lastJson, final int[] same) {
        ui.postDelayed(() -> {
            if (engines.get(id) != w) { callback(cb, true, "{\"ok\":false,\"error\":\"closed\"}"); return; }
            w.evaluateJavascript(harvestJs, v -> {
                boolean done = System.currentTimeMillis() - t0 > wait;
                try {
                    if (v != null && v.startsWith("{")) {
                        JSONObject o = new JSONObject(v);
                        String href = o.optString("href");
                        if (href.startsWith("http")) {
                            int n = o.getJSONArray("urls").length();
                            if (lastJson[0] != null && n == last[0] && href.equals(lastHref[0]) && w.getProgress() >= 100) same[0]++; else same[0] = 0;
                            last[0] = n; lastHref[0] = href; lastJson[0] = v;
                            w.evaluateJavascript("window.scrollTo(0, document.documentElement.scrollHeight)", null);
                            if (same[0] >= 2 && System.currentTimeMillis() - t0 > 5000) done = true;
                        }
                    }
                } catch (Exception ignored) { }
                if (!done) { engineRead(id, w, cb, t0, wait, last, lastHref, lastJson, same); return; }
                try {
                    if (lastJson[0] == null) { callback(cb, true, "{\"ok\":false,\"error\":\"no-page\"}"); return; }
                    JSONObject o = new JSONObject(lastJson[0]);
                    String title = o.optString("title"), href = o.optString("href"), text = o.optString("text");
                    boolean blocked = BLOCK.matcher(title).find() || href.matches("(?i).*(captcha|/sorry/|consent\\.).*") || (o.getJSONArray("urls").length() < 25 && BLOCK.matcher(text).find());
                    o.remove("text");
                    o.put("ok", true).put("blocked", blocked);
                    callback(cb, true, o.toString());
                } catch (Exception e) {
                    callback(cb, true, "{\"ok\":false,\"error\":\"read\"}");
                }
            });
        }, 1500);
    }

    private class Bridge {
        @JavascriptInterface
        public void engineSearch(final String idIn, final String jobJson, final String cb) {
            final String id = idIn.replaceAll("[^A-Za-z0-9]", "");
            runOnUiThread(() -> {
                try {
                    JSONObject job = new JSONObject(jobJson);
                    WebView w = engineView(id);
                    long wait = Math.min(job.optLong("wait", 16000), 60000);
                    if (job.has("url")) {
                        if (!publicUrl(new URL(job.getString("url")))) { callback(cb, true, "{\"ok\":false,\"error\":\"bad-url\"}"); return; }
                        w.loadUrl(job.getString("url"));
                    } else {
                        final JSONObject post = job.getJSONObject("post");
                        if (!publicUrl(new URL(post.getString("action")))) { callback(cb, true, "{\"ok\":false,\"error\":\"bad-url\"}"); return; }
                        w.loadDataWithBaseURL("about:blank", "<html><body></body></html>", "text/html", "utf-8", null);
                        ui.postDelayed(() -> w.evaluateJavascript(postJs + "(" + post.toString() + ")", null), 500);
                    }
                    engineRead(id, w, cb, System.currentTimeMillis(), wait, new int[]{-1}, new String[]{""}, new String[]{null}, new int[]{0});
                } catch (Exception e) {
                    callback(cb, true, "{\"ok\":false,\"error\":\"bad-job\"}");
                }
            });
        }

        /** Shows an engine's own page over the app (Back or Done closes it; the search keeps reading it after). */
        @JavascriptInterface
        public void engineShow(final String idIn) {
            final String id = idIn.replaceAll("[^A-Za-z0-9]", "");
            runOnUiThread(() -> {
                final WebView w = engines.get(id);
                if (w == null) return;
                try {
                    if (w.getParent() != null) ((android.view.ViewGroup) w.getParent()).removeView(w);
                    final android.app.Dialog d = new android.app.Dialog(MainActivity.this, android.R.style.Theme_Black_NoTitleBar);
                    final android.widget.FrameLayout f = new android.widget.FrameLayout(MainActivity.this);
                    f.addView(w, new android.widget.FrameLayout.LayoutParams(android.view.ViewGroup.LayoutParams.MATCH_PARENT, android.view.ViewGroup.LayoutParams.MATCH_PARENT));
                    android.widget.Button done = new android.widget.Button(MainActivity.this);
                    done.setText("Done");
                    done.setAllCaps(false);
                    done.setTextColor(0xFF1B1503);
                    done.setBackgroundColor(0xFFE3B341);
                    android.widget.FrameLayout.LayoutParams lp = new android.widget.FrameLayout.LayoutParams(android.view.ViewGroup.LayoutParams.WRAP_CONTENT, android.view.ViewGroup.LayoutParams.WRAP_CONTENT, android.view.Gravity.BOTTOM | android.view.Gravity.END);
                    lp.setMargins(0, 0, 32, 48);
                    f.addView(done, lp);
                    done.setOnClickListener(x -> d.dismiss());
                    d.setContentView(f);
                    d.setOnDismissListener(x -> {
                        f.removeView(w);
                        w.measure(android.view.View.MeasureSpec.makeMeasureSpec(1280, android.view.View.MeasureSpec.EXACTLY), android.view.View.MeasureSpec.makeMeasureSpec(1800, android.view.View.MeasureSpec.EXACTLY));
                        w.layout(0, 0, 1280, 1800);
                    });
                    d.show();
                } catch (Exception ignored) { }
            });
        }

        /** Opens a web page outside the app (the browser). */
        @JavascriptInterface
        public void openUrl(final String u) {
            try { URL x = new URL(u); if (publicUrl(x)) runOnUiThread(() -> { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); } catch (Exception ignored) { } }); } catch (Exception ignored) { }
        }

        /** Claude (Settings > AI): the page's request goes out from here; only ever to Anthropic's API. */
        @JavascriptInterface
        public void httpPost(final String url, final String headersJson, final String body, final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                HttpURLConnection c = null;
                try {
                    if (url == null || !url.startsWith("https://api.anthropic.com/")) {
                        out.put("ok", false).put("error", "not-allowed");
                    } else {
                        c = (HttpURLConnection) new URL(url).openConnection();
                        c.setRequestMethod("POST");
                        c.setConnectTimeout(20000);
                        c.setReadTimeout(180000);
                        c.setDoOutput(true);
                        JSONObject h = new JSONObject(headersJson == null ? "{}" : headersJson);
                        for (java.util.Iterator<String> it = h.keys(); it.hasNext(); ) { String k = it.next(); c.setRequestProperty(k, h.getString(k)); }
                        byte[] data = (body == null ? "" : body).getBytes(StandardCharsets.UTF_8);
                        c.getOutputStream().write(data);
                        c.getOutputStream().close();
                        int code = c.getResponseCode();
                        InputStream in = code >= 400 ? c.getErrorStream() : c.getInputStream();
                        out.put("ok", true).put("status", code).put("body", in == null ? "" : readAll(in));
                    }
                } catch (Exception e) {
                    try { out.put("ok", false).put("error", "network"); } catch (Exception ignored) { }
                } finally {
                    if (c != null) c.disconnect();
                }
                callback(id, true, out.toString());
            }).start();
        }

        @JavascriptInterface
        public String version() {
            return BuildConfig.VERSION_NAME;
        }

        @JavascriptInterface
        public String sharedFiles() {
            JSONArray a = new JSONArray();
            synchronized (shared) {
                for (int i = 0; i < shared.size(); i++) {
                    Uri u = shared.get(i);
                    if (u == null) continue;
                    try {
                        a.put(new JSONObject().put("i", i).put("name", nameOf(u)).put("mime", getContentResolver().getType(u)));
                    } catch (Exception ignored) {
                    }
                }
            }
            String out = a.toString();
            return out;
        }

        @JavascriptInterface
        public void clearShared() {
            synchronized (shared) { for (int i = 0; i < shared.size(); i++) shared.set(i, null); }
        }

        /** Saves a picture the page made into Pictures/<App> and answers {ok, uri}. */
        @JavascriptInterface
        public void saveData(final String base64, final String name, final String mime, final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                Uri item = null;
                try {
                    byte[] data = android.util.Base64.decode(base64, android.util.Base64.DEFAULT);
                    String clean = cleanName(name);
                    ContentResolver cr = getContentResolver();
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.DISPLAY_NAME, clean);
                    v.put(MediaStore.MediaColumns.MIME_TYPE, mime == null || mime.isEmpty() ? "image/png" : mime);
                    v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/" + APP);
                    v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                    item = SaveDir.insert(MainActivity.this, v, MediaStore.Images.Media.EXTERNAL_CONTENT_URI);
                    if (item == null) throw new Exception("Android didn't let the app save to Pictures.");
                    try (OutputStream os = cr.openOutputStream(item)) { os.write(data); }
                    v.clear();
                    v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    SaveDir.finish(MainActivity.this, item, v);
                    out.put("ok", true).put("uri", item.toString()).put("name", clean);
                } catch (Exception e) {
                    if (item != null) { try { SaveDir.drop(MainActivity.this, item); } catch (Exception ignored) { } }
                    try { out.put("ok", false).put("error", e.getMessage() == null ? "Couldn't save it." : e.getMessage()); } catch (Exception ignored) { }
                }
                callback(id, true, out.toString());
            }).start();
        }

        /** A picture copied in another app: handed to the page the same way a shared picture is. */
        @JavascriptInterface
        public boolean pasteImage() {
            try {
                android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                android.content.ClipData d = cm.getPrimaryClip();
                if (d == null) return false;
                for (int i = 0; i < d.getItemCount(); i++) {
                    Uri u = d.getItemAt(i).getUri();
                    if (u == null) continue;
                    String type = getContentResolver().getType(u);
                    if (type == null || !type.startsWith("image/")) continue;
                    synchronized (shared) { shared.add(u); }
                    return true;
                }
            } catch (Exception ignored) { }
            return false;
        }

        /** Puts text (a share link) on the clipboard. */
        @JavascriptInterface
        public void copyText(final String text) {
            runOnUiThread(() -> {
                try {
                    android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(CLIPBOARD_SERVICE);
                    cm.setPrimaryClip(android.content.ClipData.newPlainText("link", text));
                } catch (Exception ignored) { }
            });
        }

        /** Downloads a finished file into Download/<App> and answers {ok, uri}. */
        @JavascriptInterface
        public void saveUrl(final String url, final String name, final String mimeIn, final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                Uri item = null;
                HttpURLConnection c = null;
                try {
                    c = (HttpURLConnection) new URL(url).openConnection();
                    c.setConnectTimeout(20000);
                    c.setReadTimeout(120000);
                    int code = c.getResponseCode();
                    if (code != 200) {
                        String msg = "The server answered " + code + ".";
                        try {
                            msg = new JSONObject(readAll(c.getErrorStream())).optString("error", msg);
                        } catch (Exception ignored) {
                        }
                        throw new Exception(msg);
                    }
                    String clean = cleanName(name);
                    String mime = mimeIn == null || mimeIn.isEmpty() ? c.getContentType() : mimeIn;
                    if (mime == null) mime = "application/octet-stream";
                    ContentResolver cr = getContentResolver();
                    ContentValues v = new ContentValues();
                    v.put(MediaStore.MediaColumns.DISPLAY_NAME, clean);
                    v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
                    v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/" + APP);
                    v.put(MediaStore.MediaColumns.IS_PENDING, 1);
                    item = SaveDir.insert(MainActivity.this, v, MediaStore.Downloads.EXTERNAL_CONTENT_URI);
                    if (item == null) throw new Exception("Android didn't let the app save to Downloads.");
                    long total = c.getContentLengthLong(), done = 0;
                    int last = -1;
                    try (InputStream in = c.getInputStream(); OutputStream os = cr.openOutputStream(item)) {
                        byte[] buf = new byte[65536];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            os.write(buf, 0, n);
                            done += n;
                            if (total > 0) {
                                int pct = (int) (done * 100 / total);
                                if (pct != last) {
                                    last = pct;
                                    js("window.__saveProgress&&window.__saveProgress(" + JSONObject.quote(id) + "," + pct + ")");
                                }
                            }
                        }
                    }
                    v.clear();
                    v.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    SaveDir.finish(MainActivity.this, item, v);
                    out.put("ok", true).put("uri", item.toString()).put("name", clean);
                } catch (Exception e) {
                    if (item != null) {
                        try {
                            SaveDir.drop(MainActivity.this, item);
                        } catch (Exception ignored) {
                        }
                    }
                    try {
                        out.put("ok", false).put("error", e.getMessage() == null ? "Couldn't save it." : e.getMessage());
                    } catch (Exception ignored) {
                    }
                } finally {
                    if (c != null) c.disconnect();
                }
                callback(id, true, out.toString());
            }).start();
        }

        @JavascriptInterface
        public void openUri(String uri, String mime) {
            try {
                Intent i = new Intent(Intent.ACTION_VIEW);
                i.setDataAndType(Uri.parse(uri), mime == null || mime.isEmpty() ? getContentResolver().getType(Uri.parse(uri)) : mime);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(Intent.createChooser(i, "Open with"));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void shareUri(String uri, String mime) {
            try {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType(mime == null || mime.isEmpty() ? "*/*" : mime);
                i.putExtra(Intent.EXTRA_STREAM, Uri.parse(uri));
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(i, "Share"));
            } catch (Exception ignored) {
            }
        }

        @JavascriptInterface
        public void checkUpdate(final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                HttpURLConnection c = null;
                try {
                    out.put("current", BuildConfig.VERSION_NAME);
                    if (BuildConfig.UPDATE_TOKEN.isEmpty() && false) {
                        out.put("ok", false).put("error", "no-token");
                    } else {
                        c = github(RELEASES, "application/vnd.github+json");
                        int code = c.getResponseCode();
                        if (code != 200) {
                            out.put("ok", false).put("error", "http-" + code);
                        } else {
                            JSONObject rel = new JSONObject(readAll(c.getInputStream()));
                            String latest = rel.optString("tag_name", "").replaceFirst("^v", "");
                            JSONArray assets = rel.optJSONArray("assets");
                            apkAssetUrl = null;
                            if (assets != null) {
                                for (int i = 0; i < assets.length(); i++) {
                                    JSONObject a = assets.getJSONObject(i);
                                    if (APK_NAME.equals(a.optString("name"))) apkAssetUrl = a.optString("url");
                                }
                            }
                            out.put("ok", true).put("latest", latest)
                                    .put("available", apkAssetUrl != null && newer(latest, BuildConfig.VERSION_NAME));
                        }
                    }
                } catch (Exception e) {
                    try {
                        out.put("ok", false).put("error", "network");
                    } catch (Exception ignored) {
                    }
                } finally {
                    if (c != null) c.disconnect();
                }
                callback(id, true, out.toString());
            }).start();
        }

        @JavascriptInterface
        public void installUpdate(final String id) {
            new Thread(() -> {
                JSONObject out = new JSONObject();
                try {
                    if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
                        startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName())));
                        out.put("ok", false).put("error", "permission");
                        callback(id, true, out.toString());
                        return;
                    }
                    if (apkAssetUrl == null) {
                        out.put("ok", false).put("error", "no-asset");
                        callback(id, true, out.toString());
                        return;
                    }
                    HttpURLConnection c = github(apkAssetUrl, "application/octet-stream");
                    int code = c.getResponseCode();
                    if (code >= 300 && code < 400) {
                        String loc = c.getHeaderField("Location");
                        c.disconnect();
                        c = (HttpURLConnection) new URL(loc).openConnection();
                        c.setConnectTimeout(15000);
                        c.setReadTimeout(30000);
                        code = c.getResponseCode();
                    }
                    if (code != 200) {
                        c.disconnect();
                        out.put("ok", false).put("error", "http-" + code);
                        callback(id, true, out.toString());
                        return;
                    }
                    File dir = new File(getCacheDir(), "updates");
                    dir.mkdirs();
                    File apk = new File(dir, APK_NAME);
                    long total = c.getContentLengthLong(), done = 0;
                    int lastPct = -1;
                    try (InputStream in = c.getInputStream(); FileOutputStream fo = new FileOutputStream(apk)) {
                        byte[] buf = new byte[16384];
                        int n;
                        while ((n = in.read(buf)) != -1) {
                            fo.write(buf, 0, n);
                            done += n;
                            if (total > 0) {
                                int pct = (int) (done * 100 / total);
                                if (pct != lastPct) {
                                    lastPct = pct;
                                    js("window.__updateProgress&&window.__updateProgress(" + pct + ")");
                                }
                            }
                        }
                    } finally {
                        c.disconnect();
                    }
                    Uri uri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".files", apk);
                    Intent i = new Intent(Intent.ACTION_VIEW);
                    i.setDataAndType(uri, "application/vnd.android.package-archive");
                    i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(i);
                    out.put("ok", true);
                } catch (Exception e) {
                    try {
                        out.put("ok", false).put("error", "network");
                    } catch (Exception ignored) {
                    }
                }
                callback(id, true, out.toString());
            }).start();
        }
    }

    /** The phone's status and navigation bars take the page's background ("dark|rgb(20, 22, 26)"), with dark icons in Light. */
    private void agBars(String s) {
        try {
            String t = s == null ? "" : s.split("\\|")[0];
            int c = 0xFF000000;
            java.util.regex.Matcher m = java.util.regex.Pattern.compile("(\\d+)\\D+(\\d+)\\D+(\\d+)").matcher(s == null ? "" : s);
            if (m.find()) c = 0xFF000000 | (Integer.parseInt(m.group(1)) << 16) | (Integer.parseInt(m.group(2)) << 8) | Integer.parseInt(m.group(3));
            else if ("light".equals(t)) c = 0xFFF3F4F6;
            android.view.Window w = getWindow();
            w.setStatusBarColor(c);
            w.setNavigationBarColor(c);
            if (web != null) web.setBackgroundColor(c);
            android.view.View d = w.getDecorView();
            int f = d.getSystemUiVisibility(), lightBits = android.view.View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | android.view.View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            d.setSystemUiVisibility("light".equals(t) ? (f | lightBits) : (f & ~lightBits));
        } catch (Exception ignored) {}
    }
}
