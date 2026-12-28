package tk.therealsuji.vtopchennai.helpers;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.res.AssetManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebView;

import java.util.Objects;
import java.util.function.Function;

import tk.therealsuji.vtopchennai.BuildConfig;

public class DebugHelper {

    /**
     * Check if the current VTOP login is a dummy debug login
     *
     * @param context The app context
     * @return true if this is a dummy login, false otherwise
     */
    public static boolean isDebugLogin(Context context) {

        if (!BuildConfig.DEBUG) {
            return false;
        }

        String debugUsername = "20BCE1198";
        String debugPassword = "password";

        SharedPreferences encryptedSharedPreferences = SettingsRepository.getEncryptedSharedPreferences(context);

        if (encryptedSharedPreferences != null) {
            String username = encryptedSharedPreferences.getString("username", null);
            String password = encryptedSharedPreferences.getString("password", null);

            return debugUsername.equalsIgnoreCase(username) && debugPassword.equals(password);
        }

        return false;
    }

    /**
     * Intercept VTOP requests for a dummy login for the purpose of testing
     *
     * @param webView The webview that is being intercepted
     * @param request The incoming request
     * @return The mocked response
     */
    public static WebResourceResponse interceptRequestsForVTOPDebugLogin(WebView webView, WebResourceRequest request) {

        if (!BuildConfig.DEBUG) {
            return null;
        }

        Function<String, WebResourceResponse> handleResponse = asset -> {
            AssetManager assetManager = webView.getContext().getAssets();

            // Delay the response by 300ms to simulate loading
            try {
                Thread.sleep(300);
            } catch (InterruptedException ignored) {
            }

            try {
                return new WebResourceResponse("text/html", "UTF-8", 200, "OK", null, assetManager.open("response/" + asset));
            } catch (Exception ignored) {
                return null;
            }
        };

        switch (Objects.requireNonNull(request.getUrl().getPath())) {
            case "/vtop/home":
                return handleResponse.apply("home-page.html");
            case "/vtop/studentsRecord/StudentProfileAllView":
                return handleResponse.apply("profile-page.html");
            case "/vtop/academics/common/StudentTimeTableChn":
                return handleResponse.apply("semesters-page.html");
            case "/vtop/processViewTimeTable":
                return handleResponse.apply("timetable-page.html");
            case "/vtop/processViewStudentAttendance":
                return handleResponse.apply("attendance-page.html");
            case "/vtop/examinations/doStudentMarkView":
                return handleResponse.apply("marks-page.html");
            case "/vtop/examinations/examGradeView/doStudentGradeView":
                return handleResponse.apply("grades-page.html");
            case "/vtop/examinations/examGradeView/StudentGradeHistory":
                return handleResponse.apply("grade-history-page.html");
            case "/vtop/examinations/doSearchExamScheduleForStudent":
                return handleResponse.apply("exam-schedule-page.html");
            case "/vtop/proctor/viewProctorDetails":
                return handleResponse.apply("proctor-page.html");
            case "/vtop/hrms/viewHodDeanDetails":
                return handleResponse.apply("dean-hod-page.html");
            case "/vtop/p2p/getReceiptsApplno":
                return handleResponse.apply("receipts-page.html");
            case "/vtop/p2p/Payments":
                return handleResponse.apply("payments-page.html");
        }

        return null;
    }
}
