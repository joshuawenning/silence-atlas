use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_may_join_the_contemplation_presence_channel(app: Application) {
    app.post("/broadcasting/auth")
        .form([("socket_id", "1234.5678"), ("channel_name", "presence-contemplation")])
        .await
        .assert_ok();
}
