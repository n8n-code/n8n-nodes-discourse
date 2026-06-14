import type { INodeProperties } from 'n8n-workflow';

export const badgesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					]
				}
			},
			"options": [
				{
					"name": "Admin List Badges",
					"value": "Admin List Badges",
					"action": "List badges",
					"description": "List badges",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/admin/badges.json"
						}
					}
				},
				{
					"name": "Create Badge",
					"value": "Create Badge",
					"action": "Create badge",
					"description": "Create badge",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/badges.json"
						}
					}
				},
				{
					"name": "Delete Badge",
					"value": "Delete Badge",
					"action": "Delete badge",
					"description": "Delete badge",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/admin/badges/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Update Badge",
					"value": "Update Badge",
					"action": "Update badge",
					"description": "Update badge",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/admin/badges/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "List User Badges",
					"value": "List User Badges",
					"action": "List badges for a user",
					"description": "List badges for a user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user-badges/{{$parameter[\"username\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /admin/badges.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Admin List Badges"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/badges.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Create Badge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Badge Type ID",
			"name": "badge_type_id",
			"type": "number",
			"default": 0,
			"description": "The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.",
			"routing": {
				"send": {
					"property": "badge_type_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Create Badge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the new badge.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Create Badge"
					]
				}
			}
		},
		{
			"displayName": "DELETE /admin/badges/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Delete Badge"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Delete Badge"
					]
				}
			}
		},
		{
			"displayName": "PUT /admin/badges/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Update Badge"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Update Badge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Badge Type ID",
			"name": "badge_type_id",
			"type": "number",
			"default": 0,
			"description": "The ID for the badge type. 1 for Gold, 2 for Silver,\n3 for Bronze.",
			"routing": {
				"send": {
					"property": "badge_type_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Update Badge"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
			"description": "The name for the new badge.",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"Update Badge"
					]
				}
			}
		},
		{
			"displayName": "GET /user-badges/{username}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"List User Badges"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Badges"
					],
					"operation": [
						"List User Badges"
					]
				}
			}
		},
];
