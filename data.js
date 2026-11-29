window.DASH_DATA = {
  "updatedAt": "2026-11-29T15:25:01+08:00",
  "weather": {
    "ok": true,
    "provider": "cyberboss",
    "description": "晴",
    "iconKey": "clear",
    "tempC": 7.55,
    "feelsLikeC": 5.1,
    "humidity": 42,
    "windKph": 5.17,
    "windDir": "",
    "place": "北京",
    "observedAt": "2026-11-29T12:19:08+08:00",
    "fetchedAt": "2026-11-29T15:25:01+08:00",
    "error": null,
    "checkedAt": "2026-11-29T15:25:01+08:00",
    "lastSuccessAt": "2026-11-29T15:25:01+08:00",
    "stale": false
  },
  "sources": {
    "deepseek": {
      "ok": true,
      "label": "DeepSeek",
      "balance": 2.85,
      "currency": "CNY",
      "detail": "余额 ¥2.85",
      "fetchedAt": "2026-11-29T15:24:00+08:00",
      "error": null,
      "checkedAt": "2026-11-29T15:25:01+08:00",
      "lastSuccessAt": "2026-11-29T15:25:01+08:00",
      "stale": false
    },
    "claude": {
      "ok": true,
      "label": "Claude",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 49,
          "resetAt": "2026-11-29T15:39:59+08:00",
          "stale": false,
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-29T15:25:01+08:00"
        },
        {
          "name": "7天",
          "usedPct": 30,
          "resetAt": "2026-12-03T19:59:59+08:00",
          "stale": false,
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-29T15:25:01+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 0,
          "resetAt": "2026-11-19T20:00:00+08:00",
          "stale": true,
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-17T16:00:04+08:00"
        }
      ],
      "fetchedAt": "2026-11-29T15:24:00+08:00",
      "error": "部分额度窗口沿用上次成功值",
      "checkedAt": "2026-11-29T15:25:01+08:00",
      "lastSuccessAt": "2026-11-29T15:25:01+08:00",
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
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-29T15:25:01+08:00"
        },
        {
          "name": "周",
          "usedPct": 32,
          "resetAt": "2026-12-02T15:22:23+08:00",
          "stale": false,
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-29T15:25:01+08:00"
        }
      ],
      "fetchedAt": "2026-11-29T15:24:00+08:00",
      "error": null,
      "checkedAt": "2026-11-29T15:25:01+08:00",
      "lastSuccessAt": "2026-11-29T15:25:01+08:00",
      "stale": false
    },
    "kimi": {
      "ok": true,
      "label": "Kimi",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 0,
          "resetAt": "2026-11-29T18:02:02+08:00",
          "stale": true,
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-29T15:21:04+08:00"
        },
        {
          "name": "周",
          "usedPct": 23,
          "resetAt": "2026-12-04T13:02:02+08:00",
          "stale": true,
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-29T15:21:04+08:00"
        },
        {
          "name": "月",
          "usedPct": 6.9,
          "resetAt": "2026-12-14T00:00:00+08:00",
          "observedAt": "2026-11-18T08:06:06+08:00",
          "stale": true,
          "healthCode": "monthly_login_required",
          "healthMessage": "月额度获取失败，当前为旧值",
          "checkedAt": "2026-11-29T15:25:01+08:00",
          "lastSuccessAt": "2026-11-18T08:06:06+08:00",
          "detailText": "⚠ 月额度获取失败，当前为旧值"
        }
      ],
      "fetchedAt": "2026-11-29T15:21:00+08:00",
      "error": "fetch failed",
      "checkedAt": "2026-11-29T15:25:01+08:00",
      "lastSuccessAt": "2026-11-29T15:21:04+08:00",
      "stale": true,
      "partialStale": true,
      "quotaWatch": {
        "status": "anomaly",
        "code": "monthly_login_required",
        "target": "月",
        "message": "月额度获取失败，当前为旧值",
        "firstSeenAt": "2026-11-19T08:00:07+08:00",
        "checkedAt": "2026-11-29T15:21:04+08:00",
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
      "lastAttemptAt": "2026-11-29T15:25:01+08:00"
    }
  },
  "quote": {
    "text": "博观而约取，厚积而薄发。",
    "source": "苏轼《稼说送张琥》"
  }
};
