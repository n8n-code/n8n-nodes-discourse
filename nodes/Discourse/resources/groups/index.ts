import type { INodeProperties } from 'n8n-workflow';

export const groupsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					]
				}
			},
			"options": [
				{
					"name": "Create Group",
					"value": "Create Group",
					"action": "Create a group",
					"description": "Create a group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/groups.json"
						}
					}
				},
				{
					"name": "Delete Group",
					"value": "Delete Group",
					"action": "Delete a group",
					"description": "Delete a group",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/admin/groups/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "List Groups",
					"value": "List Groups",
					"action": "List groups",
					"description": "List groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups.json"
						}
					}
				},
				{
					"name": "Get Group",
					"value": "Get Group",
					"action": "Get a group",
					"description": "Get a group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Update Group",
					"value": "Update Group",
					"action": "Update a group",
					"description": "Update a group",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/groups/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Remove Group Members",
					"value": "Remove Group Members",
					"action": "Remove group members",
					"description": "Remove group members",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/groups/{{$parameter[\"id\"]}}/members.json"
						}
					}
				},
				{
					"name": "List Group Members",
					"value": "List Group Members",
					"action": "List group members",
					"description": "List group members",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/groups/{{$parameter[\"id\"]}}/members.json"
						}
					}
				},
				{
					"name": "Add Group Members",
					"value": "Add Group Members",
					"action": "Add group members",
					"description": "Add group members",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/groups/{{$parameter[\"id\"]}}/members.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /admin/groups.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group",
			"name": "group",
			"type": "json",
			"default": "{\n  \"muted_category_ids\": [\n    null\n  ],\n  \"regular_category_ids\": [\n    null\n  ],\n  \"tracking_category_ids\": [\n    null\n  ],\n  \"watching_category_ids\": [\n    null\n  ],\n  \"watching_first_post_category_ids\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /admin/groups/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Delete Group"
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
						"Groups"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "GET /groups.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Use group name instead of id",
			"default": "name",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Get Group"
					]
				}
			}
		},
		{
			"displayName": "PUT /groups/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group"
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
						"Groups"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group",
			"name": "group",
			"type": "json",
			"default": "{\n  \"muted_category_ids\": [\n    null\n  ],\n  \"regular_category_ids\": [\n    null\n  ],\n  \"tracking_category_ids\": [\n    null\n  ],\n  \"watching_category_ids\": [\n    null\n  ],\n  \"watching_first_post_category_ids\": [\n    null\n  ]\n}",
			"routing": {
				"send": {
					"property": "group",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Update Group"
					]
				}
			}
		},
		{
			"displayName": "DELETE /groups/{id}/members.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Remove Group Members"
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
						"Groups"
					],
					"operation": [
						"Remove Group Members"
					]
				}
			}
		},
		{
			"displayName": "Usernames",
			"name": "usernames",
			"type": "string",
			"default": "",
			"description": "comma separated list",
			"routing": {
				"send": {
					"property": "usernames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Remove Group Members"
					]
				}
			}
		},
		{
			"displayName": "GET /groups/{id}/members.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"description": "Use group name instead of id",
			"default": "name",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "PUT /groups/{id}/members.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add Group Members"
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
						"Groups"
					],
					"operation": [
						"Add Group Members"
					]
				}
			}
		},
		{
			"displayName": "Usernames",
			"name": "usernames",
			"type": "string",
			"default": "",
			"description": "comma separated list",
			"routing": {
				"send": {
					"property": "usernames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Groups"
					],
					"operation": [
						"Add Group Members"
					]
				}
			}
		},
];
