window.DASH_DATA = {
  "updatedAt": "2026-12-05T08:36:06+08:00",
  "weather": {
    "ok": true,
    "provider": "cyberboss",
    "description": "雾霾",
    "iconKey": "fog",
    "tempC": 3.65,
    "feelsLikeC": 1.6,
    "humidity": 99,
    "windKph": 6.03,
    "windDir": "",
    "place": "北京",
    "observedAt": "2026-12-05T01:36:34+08:00",
    "fetchedAt": "2026-12-05T08:36:06+08:00",
    "error": null,
    "checkedAt": "2026-12-05T08:36:06+08:00",
    "lastSuccessAt": "2026-12-05T08:36:06+08:00",
    "stale": false
  },
  "sources": {
    "deepseek": {
      "ok": true,
      "label": "DeepSeek",
      "balance": 2.76,
      "currency": "CNY",
      "detail": "余额 ¥2.76",
      "fetchedAt": "2026-12-05T08:36:00+08:00",
      "error": null,
      "checkedAt": "2026-12-05T08:36:06+08:00",
      "lastSuccessAt": "2026-12-05T08:36:06+08:00",
      "stale": false
    },
    "claude": {
      "ok": true,
      "label": "Claude",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 12,
          "resetAt": "2026-12-05T12:29:59+08:00",
          "stale": true,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-12-05T08:27:06+08:00"
        },
        {
          "name": "7天",
          "usedPct": 12,
          "resetAt": "2026-12-10T19:59:59+08:00",
          "stale": true,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-12-05T08:27:06+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 0,
          "resetAt": "2026-11-19T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-11-17T16:00:04+08:00"
        }
      ],
      "fetchedAt": "2026-12-05T08:27:00+08:00",
      "error": "HTTP 401 OAuth access token has expired. Re-authenticate to continue.",
      "checkedAt": "2026-12-05T08:36:06+08:00",
      "lastSuccessAt": "2026-12-05T08:27:06+08:00",
      "stale": true,
      "partialStale": true,
      "lastAttemptAt": "2026-12-05T08:36:06+08:00"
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
          "stale": false,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-12-05T08:36:06+08:00"
        },
        {
          "name": "周",
          "usedPct": 14,
          "resetAt": "2026-12-10T15:55:48+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-12-05T08:36:06+08:00"
        }
      ],
      "fetchedAt": "2026-12-05T08:36:00+08:00",
      "error": null,
      "checkedAt": "2026-12-05T08:36:06+08:00",
      "lastSuccessAt": "2026-12-05T08:36:06+08:00",
      "stale": false
    },
    "kimi": {
      "ok": true,
      "label": "Kimi",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 8,
          "resetAt": "2026-12-05T09:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-12-05T08:36:06+08:00"
        },
        {
          "name": "周",
          "usedPct": 13,
          "resetAt": "2026-12-11T13:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-12-05T08:36:06+08:00"
        },
        {
          "name": "月",
          "usedPct": 6.9,
          "resetAt": "2026-12-14T00:00:00+08:00",
          "observedAt": "2026-11-18T08:06:06+08:00",
          "stale": true,
          "healthCode": "monthly_login_required",
          "healthMessage": "月额度获取失败，当前为旧值",
          "checkedAt": "2026-12-05T08:36:06+08:00",
          "lastSuccessAt": "2026-11-18T08:06:06+08:00",
          "detailText": "⚠ 月额度获取失败，当前为旧值"
        }
      ],
      "fetchedAt": "2026-12-05T08:36:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-12-05T08:36:06+08:00",
      "lastSuccessAt": "2026-12-05T08:36:06+08:00",
      "stale": false,
      "partialStale": true,
      "quotaWatch": {
        "status": "anomaly",
        "code": "monthly_login_required",
        "target": "月",
        "message": "月额度获取失败，当前为旧值",
        "firstSeenAt": "2026-11-19T08:00:07+08:00",
        "checkedAt": "2026-12-05T08:36:06+08:00",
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
    "text": "人无癖不可与交，以其无深情也；人无疵不可与交，以其无真气也。",
    "source": "张岱《陶庵梦忆·祁止祥癖》"
  }
};
