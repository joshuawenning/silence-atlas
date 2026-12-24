use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("atlas_moments", |table| {
            table.id();
            table.string("visitor_key").index();
            table.foreign_id("user_id").nullable().constrained().null_on_delete();
            table.foreign_id("passage_id").constrained().cascade_on_delete();
            table.integer("verse_number").nullable();
            table.text("note").nullable();
            table.double("constellation_x").nullable();
            table.double("constellation_y").nullable();
            table.timestamp("saved_at");
            table.timestamps();

            table.index(["visitor_key", "saved_at"]);
            table.index(["user_id", "saved_at"]);
        })
        .await
}
