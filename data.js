window.DASH_DATA = {
  "updatedAt": "2026-12-05T01:06:08+08:00",
  "weather": {
    "ok": true,
    "provider": "cyberboss",
    "description": "雾霾",
    "iconKey": "fog",
    "tempC": 0.65,
    "feelsLikeC": -1.3,
    "humidity": 96,
    "windKph": 2.68,
    "windDir": "",
    "place": "北京",
    "observedAt": "2026-12-04T20:36:31+08:00",
    "fetchedAt": "2026-12-05T01:06:08+08:00",
    "error": null,
    "checkedAt": "2026-12-05T01:06:08+08:00",
    "lastSuccessAt": "2026-12-05T01:06:08+08:00",
    "stale": false
  },
  "sources": {
    "deepseek": {
      "ok": true,
      "label": "DeepSeek",
      "balance": 2.76,
      "currency": "CNY",
      "detail": "余额 ¥2.76",
      "fetchedAt": "2026-12-05T01:06:00+08:00",
      "error": null,
      "checkedAt": "2026-12-05T01:06:08+08:00",
      "lastSuccessAt": "2026-12-05T01:06:08+08:00",
      "stale": false
    },
    "claude": {
      "ok": true,
      "label": "Claude",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 24,
          "resetAt": "2026-12-05T01:39:59+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-12-05T01:06:08+08:00"
        },
        {
          "name": "7天",
          "usedPct": 11,
          "resetAt": "2026-12-10T19:59:59+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-12-05T01:06:08+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 0,
          "resetAt": "2026-11-19T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-11-17T16:00:04+08:00"
        }
      ],
      "fetchedAt": "2026-12-05T01:06:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-12-05T01:06:08+08:00",
      "lastSuccessAt": "2026-12-05T01:06:08+08:00",
      "stale": false,
      "partialStale": true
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
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-12-05T01:06:08+08:00"
        },
        {
          "name": "周",
          "usedPct": 13,
          "resetAt": "2026-12-10T15:55:48+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-12-05T01:06:08+08:00"
        }
      ],
      "fetchedAt": "2026-12-05T01:06:00+08:00",
      "error": null,
      "checkedAt": "2026-12-05T01:06:08+08:00",
      "lastSuccessAt": "2026-12-05T01:06:08+08:00",
      "stale": false
    },
    "kimi": {
      "ok": true,
      "label": "Kimi",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 15,
          "resetAt": "2026-12-05T04:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-12-05T01:06:08+08:00"
        },
        {
          "name": "周",
          "usedPct": 10,
          "resetAt": "2026-12-11T13:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-12-05T01:06:08+08:00"
        },
        {
          "name": "月",
          "usedPct": 6.9,
          "resetAt": "2026-12-14T00:00:00+08:00",
          "observedAt": "2026-11-18T08:06:06+08:00",
          "stale": true,
          "healthCode": "monthly_login_required",
          "healthMessage": "月额度获取失败，当前为旧值",
          "checkedAt": "2026-12-05T01:06:08+08:00",
          "lastSuccessAt": "2026-11-18T08:06:06+08:00",
          "detailText": "⚠ 月额度获取失败，当前为旧值"
        }
      ],
      "fetchedAt": "2026-12-05T01:06:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-12-05T01:06:08+08:00",
      "lastSuccessAt": "2026-12-05T01:06:08+08:00",
      "stale": false,
      "partialStale": true,
      "quotaWatch": {
        "status": "anomaly",
        "code": "monthly_login_required",
        "target": "月",
        "message": "月额度获取失败，当前为旧值",
        "firstSeenAt": "2026-11-19T08:00:07+08:00",
        "checkedAt": "2026-12-05T01:06:08+08:00",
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
    "text": "人一能之，己百之；人十能之，己千之。果能此道矣，虽愚必明，虽柔必强。",
    "source": "《礼记·中庸》"
  }
};
