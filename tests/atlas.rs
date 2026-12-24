use laravel::testing::prelude::*;
use laravel::time::civil::Date;

#[laravel::test]
async fn the_atlas_page_renders_for_a_guest(app: Application) {
    app.get("/atlas")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Atlas")
        .has("moments");
}

#[laravel::test]
async fn a_guest_can_save_the_verse_of_the_day(app: Application) {
    app.travel_to(Date::constant(2026, 1, 1).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    app.post("/atlas")
        .form([("slug", "psalm-46-10")])
        .follow_redirects()
        .await
        .assert_ok()
        .assert_inertia()
        .component("Atlas")
        .has_count("moments", 1)
        .equals("moments.0.reference", "Psalm 46:10");
}
