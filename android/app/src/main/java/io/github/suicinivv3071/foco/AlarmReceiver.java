package io.github.suicinivv3071.foco;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Dispara a notificação do fim do foco agendada pelo app e tira o cronômetro da barra. */
public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String t = i.getStringExtra("t"), b = i.getStringExtra("b");
        Ticker.hide(c);
        if (t != null) Notifier.show(c, t, b != null ? b : "O tempo acabou.");
    }
}
