window.DASH_DATA = {
  "updatedAt": "2026-11-30T07:54:07+08:00",
  "weather": {
    "ok": true,
    "provider": "cyberboss",
    "description": "雾霾",
    "iconKey": "fog",
    "tempC": -2.65,
    "feelsLikeC": -4.9,
    "humidity": 97,
    "windKph": 2.25,
    "windDir": "",
    "place": "北京",
    "observedAt": "2026-11-30T07:34:20+08:00",
    "fetchedAt": "2026-11-30T07:54:07+08:00",
    "error": null,
    "checkedAt": "2026-11-30T07:54:07+08:00",
    "lastSuccessAt": "2026-11-30T07:54:07+08:00",
    "stale": false
  },
  "sources": {
    "deepseek": {
      "ok": true,
      "label": "DeepSeek",
      "balance": 2.82,
      "currency": "CNY",
      "detail": "余额 ¥2.82",
      "fetchedAt": "2026-11-30T07:54:00+08:00",
      "error": null,
      "checkedAt": "2026-11-30T07:54:07+08:00",
      "lastSuccessAt": "2026-11-30T07:54:07+08:00",
      "stale": false
    },
    "claude": {
      "ok": true,
      "label": "Claude",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 2,
          "resetAt": "2026-11-30T11:40:00+08:00",
          "stale": true,
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-30T07:51:07+08:00"
        },
        {
          "name": "7天",
          "usedPct": 34,
          "resetAt": "2026-12-03T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-30T07:51:07+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 0,
          "resetAt": "2026-11-19T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-17T16:00:04+08:00"
        }
      ],
      "fetchedAt": "2026-11-30T07:51:00+08:00",
      "error": "HTTP 401 OAuth access token has expired. Re-authenticate to continue.",
      "checkedAt": "2026-11-30T07:54:07+08:00",
      "lastSuccessAt": "2026-11-30T07:51:07+08:00",
      "stale": true,
      "partialStale": true,
      "lastAttemptAt": "2026-11-30T07:54:07+08:00"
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
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-30T07:54:07+08:00"
        },
        {
          "name": "周",
          "usedPct": 41,
          "resetAt": "2026-12-02T15:22:23+08:00",
          "stale": false,
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-30T07:54:07+08:00"
        }
      ],
      "fetchedAt": "2026-11-30T07:54:00+08:00",
      "error": null,
      "checkedAt": "2026-11-30T07:54:07+08:00",
      "lastSuccessAt": "2026-11-30T07:54:07+08:00",
      "stale": false
    },
    "kimi": {
      "ok": true,
      "label": "Kimi",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 0,
          "resetAt": "2026-11-30T09:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-30T07:54:07+08:00"
        },
        {
          "name": "周",
          "usedPct": 31,
          "resetAt": "2026-12-04T13:02:02+08:00",
          "stale": false,
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-30T07:54:07+08:00"
        },
        {
          "name": "月",
          "usedPct": 6.9,
          "resetAt": "2026-12-14T00:00:00+08:00",
          "observedAt": "2026-11-18T08:06:06+08:00",
          "stale": true,
          "healthCode": "monthly_login_required",
          "healthMessage": "月额度获取失败，当前为旧值",
          "checkedAt": "2026-11-30T07:54:07+08:00",
          "lastSuccessAt": "2026-11-18T08:06:06+08:00",
          "detailText": "⚠ 月额度获取失败，当前为旧值"
        }
      ],
      "fetchedAt": "2026-11-30T07:54:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-11-30T07:54:07+08:00",
      "lastSuccessAt": "2026-11-30T07:54:07+08:00",
      "stale": false,
      "partialStale": true,
      "quotaWatch": {
        "status": "anomaly",
        "code": "monthly_login_required",
        "target": "月",
        "message": "月额度获取失败，当前为旧值",
        "firstSeenAt": "2026-11-19T08:00:07+08:00",
        "checkedAt": "2026-11-30T07:54:07+08:00",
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
    "text": "古之立大事者，不惟有超世之才，亦必有坚忍不拔之志。",
    "source": "苏轼《晁错论》"
  }
};
