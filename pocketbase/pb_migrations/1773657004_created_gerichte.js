/// <reference path="../pb_data/types.d.ts" />
migrate((app) => {
  const collection = new Collection({
    "createRule": null,
    "deleteRule": null,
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
        "autogeneratePattern": "",
        "hidden": false,
        "id": "text1818314462",
        "max": 0,
        "min": 0,
        "name": "gericht_id",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": true,
        "system": false,
        "type": "text"
      },
      {
        "autogeneratePattern": "",
        "hidden": false,
        "id": "text1579384326",
        "max": 0,
        "min": 0,
        "name": "name",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": true,
        "system": false,
        "type": "text"
      },
      {
        "hidden": false,
        "id": "select37857821",
        "maxSelect": 1,
        "name": "typ",
        "presentable": false,
        "required": true,
        "system": false,
        "type": "select",
        "values": [
          "olg",
          "landgericht",
          "amtsgericht",
          "arbeitsgericht",
          "sozialgericht",
          "verwaltungsgericht",
          "finanzgericht"
        ]
      },
      {
        "autogeneratePattern": "",
        "hidden": false,
        "id": "text3277785110",
        "max": 0,
        "min": 0,
        "name": "adresse",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": false,
        "system": false,
        "type": "text"
      },
      {
        "autogeneratePattern": "",
        "hidden": false,
        "id": "text3525840331",
        "max": 0,
        "min": 0,
        "name": "plz",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": false,
        "system": false,
        "type": "text"
      },
      {
        "autogeneratePattern": "",
        "hidden": false,
        "id": "text4021418843",
        "max": 0,
        "min": 0,
        "name": "stadtteil",
        "pattern": "",
        "presentable": false,
        "primaryKey": false,
        "required": false,
        "system": false,
        "type": "text"
      },
      {
        "hidden": false,
        "id": "bool3505790345",
        "name": "aktiv",
        "presentable": false,
        "required": false,
        "system": false,
        "type": "bool"
      }
    ],
    "id": "pbc_3990363958",
    "indexes": [
      "CREATE UNIQUE INDEX idx_gericht_id ON gerichte (gericht_id)"
    ],
    "listRule": "",
    "name": "gerichte",
    "system": false,
    "type": "base",
    "updateRule": null,
    "viewRule": ""
  });

  return app.save(collection);
}, (app) => {
  const collection = app.findCollectionByNameOrId("pbc_3990363958");

  return app.delete(collection);
})
