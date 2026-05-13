var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrada",
      "name": "Entrada",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.3006637477204368,
          "pitch": 0.26122830089838445,
          "rotation": 0,
          "target": "2-pasillo-recmaras"
        },
        {
          "yaw": -0.40157586565637793,
          "pitch": 0.06182702423988928,
          "rotation": 0,
          "target": "1-sala-comedor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sala-comedor",
      "name": "Sala Comedor",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6597234655801216,
          "pitch": 0.21255138156442044,
          "rotation": 0,
          "target": "3-terraza"
        },
        {
          "yaw": -2.976501848868736,
          "pitch": 0.1756274336908774,
          "rotation": 0,
          "target": "0-entrada"
        },
        {
          "yaw": -1.8871899442321052,
          "pitch": 0.34006430374371277,
          "rotation": 0,
          "target": "4-lavandera"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pasillo-recmaras",
      "name": "Pasillo Recámaras",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.23538350153513576,
          "pitch": 0.1666173840086902,
          "rotation": 0,
          "target": "5-recmara-principal"
        },
        {
          "yaw": -2.857561233465457,
          "pitch": 0.18852921719574312,
          "rotation": 0,
          "target": "0-entrada"
        },
        {
          "yaw": 2.9434320979610646,
          "pitch": 0.1997682909451921,
          "rotation": 0,
          "target": "7-recmara-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-terraza",
      "name": "Terraza",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.366327837225512,
          "pitch": 0.44482890837918454,
          "rotation": 0,
          "target": "1-sala-comedor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-lavandera",
      "name": "Lavandería",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1956300320927333,
          "pitch": 0.39166436586643094,
          "rotation": 0,
          "target": "1-sala-comedor"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-recmara-principal",
      "name": "Recámara Principal",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.947779266253324,
          "pitch": 0.19361024301642438,
          "rotation": 0,
          "target": "6-bao"
        },
        {
          "yaw": -1.50138117973823,
          "pitch": 0.21237130080005429,
          "rotation": 0,
          "target": "2-pasillo-recmaras"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-bao",
      "name": "Baño",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.501318789141454,
          "pitch": 0.3810942408346598,
          "rotation": 0,
          "target": "5-recmara-principal"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-recmara-2",
      "name": "Recámara 2",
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
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.5407960818166053,
          "pitch": 0.40690834528740893,
          "rotation": 0,
          "target": "2-pasillo-recmaras"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Residencia Kong Act 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
