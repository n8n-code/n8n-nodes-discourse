import type { INodeProperties } from 'n8n-workflow';

export const backupsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					]
				}
			},
			"options": [
				{
					"name": "Get Backups",
					"value": "Get Backups",
					"action": "List backups",
					"description": "List backups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/admin/backups.json"
						}
					}
				},
				{
					"name": "Create Backup",
					"value": "Create Backup",
					"action": "Create backup",
					"description": "Create backup",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/backups.json"
						}
					}
				},
				{
					"name": "Download Backup",
					"value": "Download Backup",
					"action": "Download backup",
					"description": "Download backup",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/admin/backups/{{$parameter[\"filename\"]}}"
						}
					}
				},
				{
					"name": "Send Download Backup Email",
					"value": "Send Download Backup Email",
					"action": "Send download backup email",
					"description": "Send download backup email",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/admin/backups/{{$parameter[\"filename\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /admin/backups.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Get Backups"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/backups.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Create Backup"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "With Uploads",
			"name": "with_uploads",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "with_uploads",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Create Backup"
					]
				}
			}
		},
		{
			"displayName": "GET /admin/backups/{filename}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Download Backup"
					]
				}
			}
		},
		{
			"displayName": "Filename",
			"name": "filename",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Download Backup"
					]
				}
			}
		},
		{
			"displayName": "Token",
			"name": "token",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "token",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Download Backup"
					]
				}
			}
		},
		{
			"displayName": "PUT /admin/backups/{filename}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Send Download Backup Email"
					]
				}
			}
		},
		{
			"displayName": "Filename",
			"name": "filename",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Backups"
					],
					"operation": [
						"Send Download Backup Email"
					]
				}
			}
		},
];
