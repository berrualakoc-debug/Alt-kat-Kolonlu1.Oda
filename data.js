var APP_DATA = {
  "scenes": [
    {
      "id": "0-gr",
      "name": "GİRİŞ",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.049334402983493675,
        "pitch": 0.1391020051807743,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.7118448401099027,
          "pitch": 0.5764416490497961,
          "rotation": 10.995574287564278,
          "target": "1-banyo"
        },
        {
          "yaw": -0.021898130680613193,
          "pitch": 0.5851698884779424,
          "rotation": 0,
          "target": "2-yatak-odasi"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-banyo",
      "name": "BANYO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -2.0760096456378676,
        "pitch": 0.03370691283664051,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 0.6992442523276203,
          "pitch": 0.8397590257831133,
          "rotation": 12.566370614359176,
          "target": "0-gr"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-yatak-odasi",
      "name": "YATAK ODASI",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.029533902815828128,
        "pitch": 0.28948255132215195,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": 2.4225047024267274,
          "pitch": 0.7235807334715645,
          "rotation": 0.7853981633974483,
          "target": "0-gr"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
