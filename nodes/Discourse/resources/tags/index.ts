import type { INodeProperties } from 'n8n-workflow';

export const tagsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					]
				}
			},
			"options": [
				{
					"name": "Get Tag",
					"value": "Get Tag",
					"action": "Get a specific tag",
					"description": "Get a specific tag",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tag/{{$parameter[\"name\"]}}.json"
						}
					}
				},
				{
					"name": "List Tag Groups",
					"value": "List Tag Groups",
					"action": "Get a list of tag groups",
					"description": "Get a list of tag groups",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tag_groups.json"
						}
					}
				},
				{
					"name": "Create Tag Group",
					"value": "Create Tag Group",
					"action": "Creates a tag group",
					"description": "Creates a tag group",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tag_groups.json"
						}
					}
				},
				{
					"name": "Get Tag Group",
					"value": "Get Tag Group",
					"action": "Get a single tag group",
					"description": "Get a single tag group",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tag_groups/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Update Tag Group",
					"value": "Update Tag Group",
					"action": "Update tag group",
					"description": "Update tag group",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/tag_groups/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "List Tags",
					"value": "List Tags",
					"action": "Get a list of tags",
					"description": "Get a list of tags",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /tag/{name}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Get Tag"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Get Tag"
					]
				}
			}
		},
		{
			"displayName": "GET /tag_groups.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"List Tag Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /tag_groups.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Create Tag Group"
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
						"Tags"
					],
					"operation": [
						"Create Tag Group"
					]
				}
			}
		},
		{
			"displayName": "GET /tag_groups/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Get Tag Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Get Tag Group"
					]
				}
			}
		},
		{
			"displayName": "PUT /tag_groups/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Update Tag Group"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"Update Tag Group"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "",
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
						"Tags"
					],
					"operation": [
						"Update Tag Group"
					]
				}
			}
		},
		{
			"displayName": "GET /tags.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Tags"
					],
					"operation": [
						"List Tags"
					]
				}
			}
		},
];
