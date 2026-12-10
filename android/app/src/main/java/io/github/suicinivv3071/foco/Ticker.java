package io.github.suicinivv3071.foco;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.os.Build;

import org.json.JSONArray;
import org.json.JSONObject;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/**
 * Cronômetro na barra de notificação: mostra o tempo correndo (o próprio Android
 * conta, mesmo com o app fechado), com Pausar/Continuar. Guarda uma cópia do
 * estado do relógio e uma fila de comandos que o site aplica quando abre.
 */
final class Ticker {
    static final String CH = "cronometro";
    static final int ID = 2;
    static final String ACT_PAUSE = "io.github.suicinivv3071.foco.PAUSE";
    static final String ACT_RESUME = "io.github.suicinivv3071.foco.RESUME";

    static SharedPreferences prefs(Context c) { return c.getSharedPreferences("ticker", Context.MODE_PRIVATE); }

    static JSONObject state(Context c) {
        try { return new JSONObject(prefs(c).getString("state", "{}")); } catch (Exception e) { return new JSONObject(); }
    }

    /** Chamado pelo site a cada mudança do relógio. */
    static synchronized void fromWeb(Context c, String json) {
        if (json == null || json.equals(prefs(c).getString("state", ""))) return;
        prefs(c).edit().putString("state", json).apply();
        apply(c, state(c));
    }

    static void apply(Context c, JSONObject s) {
        boolean running = s.optBoolean("running");
        boolean paused = s.optBoolean("paused");
        long endAt = s.optLong("endAt");
        if (running && endAt > System.currentTimeMillis()) {
            show(c, s);
            // o alarme sempre tira o cronômetro da barra no fim; só avisa com som se as notificações do app estiverem ligadas
            if (s.optBoolean("alarm")) Notifier.schedule(c, endAt, s.optString("doneTitle", "Foco"), s.optString("doneBody", "O tempo acabou."));
            else Notifier.schedule(c, endAt, null, null);
        } else {
            Notifier.cancel(c);
            if (paused && !running) show(c, s); else hide(c);
        }
    }

    static void hide(Context c) {
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.cancel(ID);
    }

    private static void channel(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationChannel ch = new NotificationChannel(CH, "Cronômetro", NotificationManager.IMPORTANCE_LOW);
        ch.setDescription("Mostra o tempo do foco correndo na barra de notificação");
        ch.setShowBadge(false);
        c.getSystemService(NotificationManager.class).createNotificationChannel(ch);
    }

    private static String mmss(long ms) {
        long s = Math.max(0, (ms + 999) / 1000);
        return String.format(Locale.US, "%02d:%02d", s / 60, s % 60);
    }

    private static PendingIntent action(Context c, String act, int code) {
        Intent i = new Intent(c, ActionReceiver.class).setAction(act);
        return PendingIntent.getBroadcast(c, code, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    static void show(Context c, JSONObject s) {
        if (!Notifier.enabled(c)) return;
        channel(c);
        boolean running = s.optBoolean("running");
        boolean foco = s.optBoolean("foco", true);
        String task = s.optString("task", "");
        String fase = foco ? "Foco" : "Pausa";
        Intent open = new Intent(c, MainActivity.class).setFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        PendingIntent pi = PendingIntent.getActivity(c, 2, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
        Notification.Builder b = Build.VERSION.SDK_INT >= 26 ? new Notification.Builder(c, CH) : new Notification.Builder(c);
        b.setSmallIcon(R.drawable.ic_notif)
            .setColor(0xFFE8432E)
            .setOngoing(true)
            .setOnlyAlertOnce(true)
            .setContentIntent(pi)
            .setCategory(Notification.CATEGORY_STOPWATCH)
            .setVisibility(Notification.VISIBILITY_PUBLIC);
        if (Build.VERSION.SDK_INT < 26) b.setPriority(Notification.PRIORITY_LOW);
        if (running) {
            long endAt = s.optLong("endAt");
            String fim = new SimpleDateFormat("HH:mm", Locale.getDefault()).format(new Date(endAt));
            b.setContentTitle(task.isEmpty() ? fase : fase + " · " + task)
                .setContentText((foco ? "Focando. Termina às " : "Descansando. Termina às ") + fim)
                .setWhen(endAt).setShowWhen(true).setUsesChronometer(true);
            if (Build.VERSION.SDK_INT >= 24) b.setChronometerCountDown(true);
            b.addAction(new Notification.Action.Builder(null, "Pausar", action(c, ACT_PAUSE, 10)).build());
        } else {
            b.setContentTitle("Pausado" + (task.isEmpty() ? "" : " · " + task))
                .setContentText("Faltam " + mmss(s.optLong("rem")) + " de " + fase.toLowerCase(Locale.ROOT))
                .setShowWhen(false);
            b.addAction(new Notification.Action.Builder(null, "Continuar", action(c, ACT_RESUME, 11)).build());
        }
        b.addAction(new Notification.Action.Builder(null, "Abrir", pi).build());
        ((NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE)).notify(ID, b.build());
    }

    /** Pausar/Continuar pela notificação: muda a cópia local já e enfileira para o site. */
    static synchronized void command(Context c, String cmd) {
        long now = System.currentTimeMillis();
        JSONObject s = state(c);
        try {
            if (cmd.equals("pause") && s.optBoolean("running")) {
                long rem = s.optLong("endAt") - now;
                if (rem <= 0) return;
                s.put("running", false).put("paused", true).put("rem", rem);
            } else if (cmd.equals("resume") && !s.optBoolean("running") && s.optLong("rem") > 0) {
                s.put("running", true).put("paused", false).put("endAt", now + s.optLong("rem"));
            } else return;
            JSONArray q = new JSONArray(prefs(c).getString("queue", "[]"));
            q.put(new JSONArray().put(cmd).put(now));
            prefs(c).edit().putString("state", s.toString()).putString("queue", q.toString()).apply();
        } catch (Exception e) { return; }
        apply(c, s);
        MainActivity a = MainActivity.current;
        if (a != null) a.runOnUiThread(a::flushCommands);
    }

    /** Script que aplica a fila no site; devolve true se o site já estava pronto. */
    static synchronized String queueScript(Context c) {
        String q = prefs(c).getString("queue", "[]");
        if (q.equals("[]")) return null;
        return "(function(q){if(!window.__focoCmd)return false;q.forEach(function(x){window.__focoCmd(x[0],x[1])});return true})(" + q + ")";
    }

    static synchronized void clearQueue(Context c, String applied) {
        // só limpa se nada novo chegou enquanto o site aplicava
        if (applied.contains(prefs(c).getString("queue", "[]"))) prefs(c).edit().putString("queue", "[]").apply();
    }
}
