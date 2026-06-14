import type { INodeProperties } from 'n8n-workflow';

export const siteDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Site"
					]
				}
			},
			"options": [
				{
					"name": "Get Site",
					"value": "Get Site",
					"action": "Get site info",
					"description": "Can be used to fetch all categories and subcategories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/site.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /site.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Site"
					],
					"operation": [
						"Get Site"
					]
				}
			}
		},
];
