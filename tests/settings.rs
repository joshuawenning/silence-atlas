use laravel::testing::prelude::*;
use laravel::time::civil::Date;

#[laravel::test]
async fn settings_show_the_current_theme(app: Application) {
    app.get("/settings")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Settings")
        .equals("theme", "all")
        .has("themes");
}

#[laravel::test]
async fn a_theme_guides_the_verse_of_the_day(app: Application) {
    app.travel_to(Date::constant(2026, 1, 1).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    app.post("/settings")
        .form([("theme", "peace")])
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contemplate")
        .equals("theme", "peace")
        .equals("passage.slug", "john-14-27");
}
