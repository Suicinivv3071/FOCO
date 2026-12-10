package io.github.suicinivv3071.foco;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

/** Botões Pausar/Continuar da notificação do cronômetro. */
public class ActionReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context c, Intent i) {
        String a = i.getAction();
        if (Ticker.ACT_PAUSE.equals(a)) Ticker.command(c, "pause");
        else if (Ticker.ACT_RESUME.equals(a)) Ticker.command(c, "resume");
    }
}
