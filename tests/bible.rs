use laravel::testing::prelude::*;
use laravel::time::civil::Date;

#[laravel::test]
async fn the_daily_reading_includes_surrounding_context(app: Application) {
    app.travel_to(Date::constant(2026, 1, 1).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    app.get("/")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contemplate")
        .has("passage.context")
        .equals("passage.book_slug", "psalm")
        .equals("passage.chapter", 46);
}

#[laravel::test]
async fn the_bible_index_lists_the_books(app: Application) {
    app.get("/bible")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Bible/Index")
        .has_count("books", 66)
        .equals("translation", "BSB");
}

#[laravel::test]
async fn a_chapter_can_be_read_in_full(app: Application) {
    app.get("/bible/john/14")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Bible/Chapter")
        .equals("book", "John")
        .equals("chapter", 14)
        .has("verses")
        .equals("saved", Vec::<i64>::new())
        .has("highlights");
}
