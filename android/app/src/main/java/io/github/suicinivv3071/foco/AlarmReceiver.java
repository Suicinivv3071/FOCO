package io.github.suicinivv3071.foco;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Dispara a notificação do fim do foco agendada pelo app. */
public class AlarmReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String t = i.getStringExtra("t"), b = i.getStringExtra("b");
        Notifier.show(c, t != null ? t : "Foco", b != null ? b : "O tempo acabou.");
    }
}
