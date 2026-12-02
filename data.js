window.DASH_DATA = {
  "updatedAt": "2026-12-02T12:45:14+08:00",
  "weather": {
    "ok": true,
    "provider": "cyberboss",
    "description": "多云",
    "iconKey": "cloudy",
    "tempC": 8.65,
    "feelsLikeC": 6.2,
    "humidity": 55.00000000000001,
    "windKph": 7.08,
    "windDir": "",
    "place": "北京",
    "observedAt": "2026-12-02T12:19:52+08:00",
    "fetchedAt": "2026-12-02T12:45:14+08:00",
    "error": null,
    "checkedAt": "2026-12-02T12:45:14+08:00",
    "lastSuccessAt": "2026-12-02T12:45:14+08:00",
    "stale": false
  },
  "sources": {
    "deepseek": {
      "ok": true,
      "label": "DeepSeek",
      "balance": 2.8,
      "currency": "CNY",
      "detail": "余额 ¥2.80",
      "fetchedAt": "2026-12-02T12:45:00+08:00",
      "error": null,
      "checkedAt": "2026-12-02T12:45:14+08:00",
      "lastSuccessAt": "2026-12-02T12:45:14+08:00",
      "stale": false
    },
    "claude": {
      "ok": true,
      "label": "Claude",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 11,
          "resetAt": "2026-12-02T14:39:59+08:00",
          "stale": true,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-12-02T12:42:06+08:00"
        },
        {
          "name": "7天",
          "usedPct": 52,
          "resetAt": "2026-12-03T19:59:59+08:00",
          "stale": true,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-12-02T12:42:06+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 0,
          "resetAt": "2026-11-19T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-11-17T16:00:04+08:00"
        }
      ],
      "fetchedAt": "2026-12-02T12:42:00+08:00",
      "error": "UND_ERR_CONNECT_TIMEOUT",
      "checkedAt": "2026-12-02T12:45:14+08:00",
      "lastSuccessAt": "2026-12-02T12:42:06+08:00",
      "stale": true,
      "partialStale": true,
      "lastAttemptAt": "2026-12-02T12:45:14+08:00"
    },
    "codex": {
      "ok": true,
      "label": "Codex",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 0,
          "resetAt": null,
          "detailText": "↻ -",
          "stale": true,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-12-02T12:42:06+08:00"
        },
        {
          "name": "周",
          "usedPct": 58,
          "resetAt": "2026-12-02T15:22:23+08:00",
          "stale": true,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-12-02T12:42:06+08:00"
        }
      ],
      "fetchedAt": "2026-12-02T12:42:00+08:00",
      "error": "failed to fetch codex rate limits: error sending request for url (https://chatgpt.com/backend-api/wham/usage)",
      "checkedAt": "2026-12-02T12:45:14+08:00",
      "lastSuccessAt": "2026-12-02T12:42:06+08:00",
      "stale": true,
      "lastAttemptAt": "2026-12-02T12:45:14+08:00"
    },
    "kimi": {
      "ok": true,
      "label": "Kimi",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 12,
          "resetAt": "2026-12-02T16:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-12-02T12:45:14+08:00"
        },
        {
          "name": "周",
          "usedPct": 65,
          "resetAt": "2026-12-04T13:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-12-02T12:45:14+08:00"
        },
        {
          "name": "月",
          "usedPct": 6.9,
          "resetAt": "2026-12-14T00:00:00+08:00",
          "observedAt": "2026-11-18T08:06:06+08:00",
          "stale": true,
          "healthCode": "monthly_login_required",
          "healthMessage": "月额度获取失败，当前为旧值",
          "checkedAt": "2026-12-02T12:45:14+08:00",
          "lastSuccessAt": "2026-11-18T08:06:06+08:00",
          "detailText": "⚠ 月额度获取失败，当前为旧值"
        }
      ],
      "fetchedAt": "2026-12-02T12:45:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-12-02T12:45:14+08:00",
      "lastSuccessAt": "2026-12-02T12:45:14+08:00",
      "stale": false,
      "partialStale": true,
      "quotaWatch": {
        "status": "anomaly",
        "code": "monthly_login_required",
        "target": "月",
        "message": "月额度获取失败，当前为旧值",
        "firstSeenAt": "2026-11-19T08:00:07+08:00",
        "checkedAt": "2026-12-02T12:45:14+08:00",
        "weeklyIncreasePct": 0,
        "fiveHourIncreasePct": 0,
        "contradictionChecks": 0,
        "lastMonthlyObservedAt": "2026-11-18T08:06:06+08:00",
        "monthlyValue": 6.9,
        "monthlyResetAt": "2026-12-14T00:00:00+08:00",
        "notifiedStatus": "anomaly",
        "lastNotifiedAt": "2026-11-19T08:00:07+08:00",
        "lastNotificationAttemptAt": "2026-11-19T08:00:07+08:00",
        "notificationError": null
      }
    }
  },
  "quote": {
    "text": "我把我整个的灵魂都给你，连同它的怪癖，耍小脾气，忽明忽暗，一千八百种坏毛病。它真讨厌，只有一点好，爱你。",
    "source": "王小波致李银河的信（《爱你就像爱生命》）"
  }
};
