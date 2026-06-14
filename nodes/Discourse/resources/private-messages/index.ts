import type { INodeProperties } from 'n8n-workflow';

export const privateMessagesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					]
				}
			},
			"options": [
				{
					"name": "Create Topic Post PM",
					"value": "Create Topic Post PM",
					"action": "Creates a new topic, a new post, or a private message",
					"description": "Creates a new topic, a new post, or a private message",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/posts.json"
						}
					}
				},
				{
					"name": "Get User Sent Private Messages",
					"value": "Get User Sent Private Messages",
					"action": "Get a list of private messages sent for a user",
					"description": "Get a list of private messages sent for a user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/topics/private-messages-sent/{{$parameter[\"username\"]}}.json"
						}
					}
				},
				{
					"name": "List User Private Messages",
					"value": "List User Private Messages",
					"action": "Get a list of private messages for a user",
					"description": "Get a list of private messages for a user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/topics/private-messages/{{$parameter[\"username\"]}}.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /posts.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Archetype",
			"name": "archetype",
			"type": "string",
			"default": "",
			"description": "Required for new private message.",
			"routing": {
				"send": {
					"property": "archetype",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Category",
			"name": "category",
			"type": "number",
			"default": 0,
			"description": "Optional if creating a new topic, and ignored if creating\na new post.",
			"routing": {
				"send": {
					"property": "category",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Created At",
			"name": "created_at",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "created_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Embed URL",
			"name": "embed_url",
			"type": "string",
			"default": "",
			"description": "Provide a URL from a remote system to associate a forum\ntopic with that URL, typically for using Discourse as a comments\nsystem for an external blog.",
			"routing": {
				"send": {
					"property": "embed_url",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external_id",
			"type": "string",
			"default": "",
			"description": "Provide an external_id from a remote system to associate\na forum topic with that id.",
			"routing": {
				"send": {
					"property": "external_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Raw",
			"name": "raw",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "raw",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Target Recipients",
			"name": "target_recipients",
			"type": "string",
			"default": "",
			"description": "Required for private message, comma separated.",
			"routing": {
				"send": {
					"property": "target_recipients",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Target Usernames",
			"name": "target_usernames",
			"type": "string",
			"default": "",
			"description": "Deprecated. Use target_recipients instead.",
			"routing": {
				"send": {
					"property": "target_usernames",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Title",
			"name": "title",
			"type": "string",
			"default": "",
			"description": "Required if creating a new topic or new private message.",
			"routing": {
				"send": {
					"property": "title",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "Topic ID",
			"name": "topic_id",
			"type": "number",
			"default": 0,
			"description": "Required if creating a new post.",
			"routing": {
				"send": {
					"property": "topic_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "GET /topics/private-messages-sent/{username}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"Get User Sent Private Messages"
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
						"Private Messages"
					],
					"operation": [
						"Get User Sent Private Messages"
					]
				}
			}
		},
		{
			"displayName": "GET /topics/private-messages/{username}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Private Messages"
					],
					"operation": [
						"List User Private Messages"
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
						"Private Messages"
					],
					"operation": [
						"List User Private Messages"
					]
				}
			}
		},
];
