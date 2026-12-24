use laravel::testing::prelude::*;

#[laravel::test]
async fn the_contemplation_page_renders_a_verse(app: Application) {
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
        );
}

#[laravel::test]
async fn a_passage_query_selects_that_reading(app: Application) {
    app.get("/?passage=john-14-27")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contemplate")
        .equals("passage.slug", "john-14-27")
        .equals("passage.reference", "John 14:27");
}
