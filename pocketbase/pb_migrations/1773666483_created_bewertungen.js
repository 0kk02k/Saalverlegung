/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = new Collection({
    "createRule": "@request.auth.id != \"\" && @request.auth.id = bewerter && @request.auth.id != bewerteter",
    "deleteRule": "@request.auth.id = bewerter",
    "fields": [
      {
        "autogeneratePattern": "[a-z0-9]{15}",
        "hidden": false,
        "id": "text3208210256",
        "max": 15,
        "min": 15,
        "name": "id",
        "pattern": "^[a-z0-9]+$",
        "presentable": false,
        "primaryKey": true,
        "required": true,
        "system": true,
        "type": "text"
      },
      {
        "cascadeDelete": false,
        "collectionId": "_pb_users_auth_",
        "hidden": false,
        "id": "relation1574500800",
        "maxSelect": 1,
        "minSelect": 0,
        "name": "bewerter",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "relation"
      },
      {
        "cascadeDelete": false,
        "collectionId": "_pb_users_auth_",
        "hidden": false,
        "id": "relation3964543377",
        "maxSelect": 1,
        "minSelect": 0,
        "name": "bewerteter",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "relation"
      },
      {
        "hidden": false,
        "id": "number3553747107",
        "max": 5,
        "min": 1,
        "name": "wert",
        "onlyInt": false,
        "presentable": false,
        "required": true,
        "system": false,
        "type": "number"
      },
      {
        "autogeneratePattern": "",
        "hidden": false,
        "id": "text1958836758",
        "max": 0,
        "min": 0,
        "name": "kommentar",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": false,
        "system": false,
        "type": "text"
      }
    ],
    "id": "pbc_1449008596",
    "indexes": [
      "CREATE UNIQUE INDEX idx_bewertung_unique ON bewertungen (bewerter, bewerteter)"
    ],
    "listRule": "@request.auth.id != \"\"",
    "name": "bewertungen",
    "system": false,
    "type": "base",
    "updateRule": "@request.auth.id = bewerter",
    "viewRule": "@request.auth.id != \"\""
  });

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_1449008596");

  return app.delete(collection);
})
