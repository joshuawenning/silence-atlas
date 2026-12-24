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
async fn a_guest_can_save_and_unsave_the_verse_of_the_day(app: Application) {
    app.travel_to(Date::constant(2026, 1, 1).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    let saved = app.post("/atlas").from("/").form([("slug", "psalm-46-10")]).await;
    saved.assert_redirect_back();

    app.get("/")
        .with_cookies_from(&saved)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Contemplate")
        .equals("saved", true);

    app.get("/atlas")
        .with_cookies_from(&saved)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Atlas")
        .has_count("moments", 1)
        .equals("moments.0.reference", "Psalm 46:10")
        .equals("moments.0.slug", "psalm-46-10")
        .equals("moments.0.href", "/bible/psalm/46#verse-10");

    let removed = app
        .delete("/atlas")
        .from("/")
        .with_cookies_from(&saved)
        .form([("slug", "psalm-46-10")])
        .await;
    removed.assert_redirect_back();

    app.get("/")
        .with_cookies_from(&removed)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("saved", false);
}

#[laravel::test]
async fn a_guest_can_save_and_unsave_a_verse_from_the_bible(app: Application) {
    let saved = app
        .post("/atlas")
        .from("/bible/john/14")
        .form([
            ("book_slug", "john"),
            ("chapter", "14"),
            ("verse", "27"),
            ("highlight", "My peace I give to you"),
        ])
        .await;
    saved.assert_redirect_back();

    app.get("/bible/john/14")
        .with_cookies_from(&saved)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Bible/Chapter")
        .equals("saved", vec![27_i64])
        .equals("highlights.27", "My peace I give to you");

    app.get("/atlas")
        .with_cookies_from(&saved)
        .await
        .assert_ok()
        .assert_inertia()
        .component("Atlas")
        .has_count("moments", 1)
        .equals("moments.0.reference", "John 14:27")
        .equals("moments.0.highlight", "My peace I give to you")
        .equals("moments.0.href", "/bible/john/14#verse-27");

    let removed = app
        .delete("/atlas")
        .from("/bible/john/14")
        .with_cookies_from(&saved)
        .form([("book_slug", "john"), ("chapter", "14"), ("verse", "27")])
        .await;
    removed.assert_redirect_back();

    app.get("/bible/john/14")
        .with_cookies_from(&removed)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("saved", Vec::<i64>::new());
}

#[laravel::test]
async fn saving_the_daily_verse_from_the_bible_keeps_the_same_moment(app: Application) {
    app.travel_to(Date::constant(2026, 1, 1).at(12, 0, 0, 0).in_tz("UTC").unwrap());

    let saved = app
        .post("/atlas")
        .from("/bible/psalm/46")
        .form([("book_slug", "psalm"), ("chapter", "46"), ("verse", "10")])
        .await;
    saved.assert_redirect_back();

    app.get("/")
        .with_cookies_from(&saved)
        .await
        .assert_ok()
        .assert_inertia()
        .equals("saved", true);

    app.get("/atlas")
        .with_cookies_from(&saved)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("moments", 1)
        .equals("moments.0.reference", "Psalm 46:10");
}

#[laravel::test]
async fn a_saved_verse_can_be_removed_from_the_atlas(app: Application) {
    let saved = app.post("/atlas").form([("slug", "psalm-46-10")]).await;

    let removed = app
        .delete("/atlas")
        .from("/atlas")
        .with_cookies_from(&saved)
        .form([("slug", "psalm-46-10")])
        .await;
    removed.assert_redirect_back();

    app.get("/atlas")
        .with_cookies_from(&removed)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("moments", 0)
        .flash("removed", "psalm-46-10");

    let restored = app
        .post("/atlas")
        .from("/atlas")
        .with_cookies_from(&removed)
        .form([("slug", "psalm-46-10")])
        .await;
    restored.assert_redirect_back();

    app.get("/atlas")
        .with_cookies_from(&restored)
        .await
        .assert_ok()
        .assert_inertia()
        .has_count("moments", 1)
        .equals("moments.0.slug", "psalm-46-10");
}

#[laravel::test]
async fn saving_an_unknown_bible_verse_is_not_found(app: Application) {
    app.post("/atlas")
        .form([("book_slug", "john"), ("chapter", "14"), ("verse", "999")])
        .await
        .assert_not_found();
}
