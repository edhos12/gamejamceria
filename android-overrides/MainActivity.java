package __APP_ID__;

import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;

import androidx.activity.OnBackPressedCallback;

import com.getcapacitor.BridgeActivity;

import java.util.Locale;

/**
 * Activity utama Jam Ceria.
 * - Menyediakan suara narator lewat TextToSpeech bawaan HP (window.AndroidTTS).
 * - Tombol Kembali HP ditangani game dulu (window.androidBack); kalau sudah di beranda, aplikasi ditutup.
 */
public class MainActivity extends BridgeActivity {
  private TextToSpeech tts;
  private boolean ttsReady = false;

  @Override
  public void onCreate(Bundle savedInstanceState) {
    super.onCreate(savedInstanceState);

    tts = new TextToSpeech(getApplicationContext(), status -> {
      if (status == TextToSpeech.SUCCESS) {
        int r = tts.setLanguage(new Locale("id", "ID"));
        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
          tts.setLanguage(Locale.getDefault());
        }
        tts.setPitch(1.2f);
        tts.setSpeechRate(0.92f);
        ttsReady = true;
      }
    });

    getBridge().getWebView().addJavascriptInterface(new TtsBridge(), "AndroidTTS");

    getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
      @Override
      public void handleOnBackPressed() {
        getBridge().getWebView().evaluateJavascript(
          "(typeof window.androidBack==='function'&&window.androidBack())===true",
          value -> {
            if (!"true".equals(value)) {
              finish();
            }
          });
      }
    });
  }

  @Override
  public void onDestroy() {
    if (tts != null) {
      tts.stop();
      tts.shutdown();
    }
    super.onDestroy();
  }

  /** Jembatan JavaScript untuk suara narator. */
  private class TtsBridge {
    @JavascriptInterface
    public void speak(String text) {
      if (tts != null && ttsReady && text != null) {
        tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "jamceria");
      }
    }

    @JavascriptInterface
    public void stop() {
      if (tts != null) {
        tts.stop();
      }
    }
  }
}
