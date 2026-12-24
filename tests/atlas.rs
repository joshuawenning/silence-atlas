use laravel::testing::prelude::*;

#[laravel::test]
async fn the_atlas_page_renders_for_a_guest(app: Application) {
    app.get("/atlas")
        .await
        .assert_ok()
        .assert_inertia()
        .component("Atlas")
        .has("moments");
}
