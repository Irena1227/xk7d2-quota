window.DASH_DATA = {
  "updatedAt": "2026-11-30T14:15:11+08:00",
  "weather": {
    "ok": true,
    "provider": "cyberboss",
    "description": "晴",
    "iconKey": "clear",
    "tempC": 15.55,
    "feelsLikeC": 12.6,
    "humidity": 44,
    "windKph": 13.25,
    "windDir": "",
    "place": "北京",
    "observedAt": "2026-11-30T13:31:02+08:00",
    "fetchedAt": "2026-11-30T14:15:11+08:00",
    "error": null,
    "checkedAt": "2026-11-30T14:15:11+08:00",
    "lastSuccessAt": "2026-11-30T14:15:11+08:00",
    "stale": false
  },
  "sources": {
    "deepseek": {
      "ok": true,
      "label": "DeepSeek",
      "balance": 2.82,
      "currency": "CNY",
      "detail": "余额 ¥2.82",
      "fetchedAt": "2026-11-30T14:15:00+08:00",
      "error": null,
      "checkedAt": "2026-11-30T14:15:11+08:00",
      "lastSuccessAt": "2026-11-30T14:15:11+08:00",
      "stale": false
    },
    "claude": {
      "ok": true,
      "label": "Claude",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 10,
          "resetAt": "2026-11-30T16:49:59+08:00",
          "stale": false,
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-30T14:15:11+08:00"
        },
        {
          "name": "7天",
          "usedPct": 37,
          "resetAt": "2026-12-03T19:59:59+08:00",
          "stale": false,
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-30T14:15:11+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 0,
          "resetAt": "2026-11-19T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-17T16:00:04+08:00"
        }
      ],
      "fetchedAt": "2026-11-30T14:15:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-11-30T14:15:11+08:00",
      "lastSuccessAt": "2026-11-30T14:15:11+08:00",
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
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-30T14:15:11+08:00"
        },
        {
          "name": "周",
          "usedPct": 43,
          "resetAt": "2026-12-02T15:22:23+08:00",
          "stale": false,
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-30T14:15:11+08:00"
        }
      ],
      "fetchedAt": "2026-11-30T14:15:00+08:00",
      "error": null,
      "checkedAt": "2026-11-30T14:15:11+08:00",
      "lastSuccessAt": "2026-11-30T14:15:11+08:00",
      "stale": false
    },
    "kimi": {
      "ok": true,
      "label": "Kimi",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 0,
          "resetAt": "2026-11-30T19:02:02+08:00",
          "stale": true,
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-30T14:12:09+08:00"
        },
        {
          "name": "周",
          "usedPct": 37,
          "resetAt": "2026-12-04T13:02:02+08:00",
          "stale": true,
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-30T14:12:09+08:00"
        },
        {
          "name": "月",
          "usedPct": 6.9,
          "resetAt": "2026-12-14T00:00:00+08:00",
          "observedAt": "2026-11-18T08:06:06+08:00",
          "stale": true,
          "healthCode": "monthly_login_required",
          "healthMessage": "月额度获取失败，当前为旧值",
          "checkedAt": "2026-11-30T14:15:11+08:00",
          "lastSuccessAt": "2026-11-18T08:06:06+08:00",
          "detailText": "⚠ 月额度获取失败，当前为旧值"
        }
      ],
      "fetchedAt": "2026-11-30T14:12:00+08:00",
      "error": "fetch failed",
      "checkedAt": "2026-11-30T14:15:11+08:00",
      "lastSuccessAt": "2026-11-30T14:12:09+08:00",
      "stale": true,
      "partialStale": true,
      "quotaWatch": {
        "status": "anomaly",
        "code": "monthly_login_required",
        "target": "月",
        "message": "月额度获取失败，当前为旧值",
        "firstSeenAt": "2026-11-19T08:00:07+08:00",
        "checkedAt": "2026-11-30T14:12:09+08:00",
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
      },
      "lastAttemptAt": "2026-11-30T14:15:11+08:00"
    }
  },
  "quote": {
    "text": "古之立大事者，不惟有超世之才，亦必有坚忍不拔之志。",
    "source": "苏轼《晁错论》"
  }
};
