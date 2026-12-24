use laravel::testing::prelude::*;
use laravel::time::civil::Date;

#[laravel::test]
async fn the_contemplation_page_renders_the_verse_of_the_day(app: Application) {
    app.travel_to(Date::constant(2026, 1, 1).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contemplate")
        .has("passage")
        .equals("passage.reference", "Psalm 46:10")
        .equals("passage.translation", "KJV")
        .equals(
            "passage.verse.text",
            "Be still, and know that I am God: I will be exalted among the heathen, I will be exalted in the earth.",
        )
        .missing("passage.previous_slug")
        .missing("passage.next_slug");
}

#[laravel::test]
async fn the_next_day_offers_a_different_verse(app: Application) {
    app.travel_to(Date::constant(2026, 1, 2).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contemplate")
        .equals("passage.slug", "psalm-23-1-3")
        .equals("passage.reference", "Psalm 23:1-3");
}
