use laravel::db::Transaction;

pub async fn migrate(tx: &mut Transaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("passages", |table| {
            table.id();
            table.string("slug").unique();
            table.string("reference");
            table.string("book");
            table.integer("chapter");
            table.integer("verse_start");
            table.integer("verse_end");
            table.string("translation");
            table.text("verse_text");
            table.text("passage_text");
            table.integer("sort_order").default(0);
            table.timestamps();

            table.index(["sort_order", "id"]);
        })
        .await
}
