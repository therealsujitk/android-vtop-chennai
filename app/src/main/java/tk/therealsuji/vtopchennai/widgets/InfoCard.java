package tk.therealsuji.vtopchennai.widgets;

import android.content.Context;
import android.content.res.TypedArray;
import android.graphics.BlurMaskFilter;
import android.graphics.RenderEffect;
import android.graphics.Shader;
import android.os.Build;
import android.util.AttributeSet;
import android.util.TypedValue;
import android.view.Gravity;
import android.widget.ImageView;
import android.widget.LinearLayout;

import androidx.annotation.Nullable;
import androidx.appcompat.widget.AppCompatTextView;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.drawable.DrawableCompat;

import com.google.android.material.color.MaterialColors;

import tk.therealsuji.vtopchennai.R;

public class InfoCard extends LinearLayout {
    private final AppCompatTextView key, value;
    private final ImageView visibility;
    private boolean isVisible = true;
    private boolean isSensitive = false;

    public InfoCard(Context context) {
        super(context);

        this.key = new AppCompatTextView(context);
        this.value = new AppCompatTextView(context);
        this.visibility = new ImageView(context);
        this.setSensitive(false);
        this.initialize(context);
    }

    public InfoCard(Context context, @Nullable AttributeSet attrs) {
        super(context, attrs);

        this.key = new AppCompatTextView(context);
        this.value = new AppCompatTextView(context);
        this.visibility = new ImageView(context);

        TypedArray a = context.getTheme().obtainStyledAttributes(attrs, R.styleable.InfoCard, 0, 0);

        try {
            this.setKey(a.getString(R.styleable.InfoCard_key));
            this.setValue(a.getString(R.styleable.InfoCard_value));
            this.setSensitive(a.getBoolean(R.styleable.InfoCard_sensitive, false));
        } finally {
            a.recycle();
        }

        this.initialize(context);
    }

    private void initialize(Context context) {
        float pixelDensity = context.getResources().getDisplayMetrics().density;

        TypedValue colorPrimary = new TypedValue();
        getContext().getTheme().resolveAttribute(R.attr.colorPrimary, colorPrimary, true);

        this.key.setTextColor(colorPrimary.data);
        this.key.setTextSize(16);

        this.value.setTextColor(colorPrimary.data);
        this.value.setTextSize(42);

        this.setGravity(Gravity.BOTTOM);
        this.setOrientation(VERTICAL);
        this.setPadding(
                (int) (20 * pixelDensity),
                (int) (20 * pixelDensity),
                (int) (20 * pixelDensity),
                (int) (20 * pixelDensity)
        );
        this.setClipChildren(false);
        this.setClipToPadding(false);
        this.setBackground(ContextCompat.getDrawable(context, R.drawable.background_card));

        if (this.isSensitive) {
            LinearLayout visibilityContainer = new LinearLayout(context);
            visibilityContainer.setLayoutParams(new LinearLayout.LayoutParams(
                    LayoutParams.MATCH_PARENT,
                    0,
                    1
            ));
            visibilityContainer.setGravity(Gravity.END);
            visibilityContainer.addView(this.visibility);
            this.addView(visibilityContainer);
            this.setOnClickListener(view -> this.toggleVisibility());
        }

        this.addView(this.value);
        this.addView(this.key);
    }

    public void setKey(String key) {
        this.key.setText(key);
    }

    public void setValue(String value) {
        this.value.setText(value);
    }

    public void setSensitive(boolean isSensitive) {
        this.isSensitive = isSensitive;
        if (isSensitive) toggleVisibility();
    }

    public void toggleVisibility() {
        if (this.isVisible) {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                this.value.setRenderEffect(
                        RenderEffect.createBlurEffect(
                                38f,
                                38f,
                                Shader.TileMode.DECAL
                        )
                );
            } else {
                BlurMaskFilter filter = new BlurMaskFilter(38f, BlurMaskFilter.Blur.NORMAL);
                this.value.getPaint().setMaskFilter(filter);
            }

            this.visibility.setImageDrawable(ContextCompat.getDrawable(this.getContext(), R.drawable.ic_visibility_off));
        } else {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                this.value.setRenderEffect(null);
            } else {
                this.value.getPaint().setMaskFilter(null);
            }

            this.visibility.setImageDrawable(ContextCompat.getDrawable(this.getContext(), R.drawable.ic_visibility));
        }

        DrawableCompat.setTint(
                DrawableCompat.wrap(this.visibility.getDrawable()),
                MaterialColors.getColor(this.visibility, R.attr.colorPrimary)
        );

        this.isVisible = !this.isVisible;
        this.value.invalidate();
    }
}
