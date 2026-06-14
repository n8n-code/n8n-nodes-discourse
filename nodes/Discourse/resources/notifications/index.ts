import type { INodeProperties } from 'n8n-workflow';

export const notificationsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Notifications"
					]
				}
			},
			"options": [
				{
					"name": "Get Notifications",
					"value": "Get Notifications",
					"action": "Get the notifications that belong to the current user",
					"description": "Get the notifications that belong to the current user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/notifications.json"
						}
					}
				},
				{
					"name": "Mark Notifications As Read",
					"value": "Mark Notifications As Read",
					"action": "Mark notifications as read",
					"description": "Mark notifications as read",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/notifications/mark-read.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /notifications.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notifications"
					],
					"operation": [
						"Get Notifications"
					]
				}
			}
		},
		{
			"displayName": "PUT /notifications/mark-read.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Notifications"
					],
					"operation": [
						"Mark Notifications As Read"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
			"description": "(optional) Leave off to mark all notifications as\nread",
			"routing": {
				"send": {
					"property": "id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Notifications"
					],
					"operation": [
						"Mark Notifications As Read"
					]
				}
			}
		},
];
