/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // add field
  collection.fields.addAt(10, new Field({
    "hidden": false,
    "id": "select2468880607",
    "maxSelect": 1,
    "name": "rolle",
    "presentable": false,
    "required": false,
    "system": false,
    "type": "select",
    "values": [
      "anwalt",
      "richter",
      "gerichtsbeschaeftigter",
      "sonstige"
    ]
  }))

  return app.save(collection)
}, (app) => {
  const collection = app.findCollectionByNameOrId("_pb_users_auth_")

  // remove field
  collection.fields.removeById("select2468880607")

  return app.save(collection)
})
