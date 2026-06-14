import type { INodeProperties } from 'n8n-workflow';

export const topicsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					]
				}
			},
			"options": [
				{
					"name": "List Latest Topics",
					"value": "List Latest Topics",
					"action": "Get the latest topics",
					"description": "Get the latest topics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/latest.json"
						}
					}
				},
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
					"name": "Update Topic",
					"value": "Update Topic",
					"action": "Update a topic",
					"description": "Update a topic",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/t/-/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Get Topic By External ID",
					"value": "Get Topic By External ID",
					"action": "Get topic by external_id",
					"description": "Get topic by external_id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/t/external_id/{{$parameter[\"external_id\"]}}.json"
						}
					}
				},
				{
					"name": "Remove Topic",
					"value": "Remove Topic",
					"action": "Remove a topic",
					"description": "Remove a topic",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/t/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Get Topic",
					"value": "Get Topic",
					"action": "Get a single topic",
					"description": "Get a single topic",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/t/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Bookmark Topic",
					"value": "Bookmark Topic",
					"action": "Bookmark topic",
					"description": "Bookmark topic",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/t/{{$parameter[\"id\"]}}/bookmark.json"
						}
					}
				},
				{
					"name": "Update Topic Timestamp",
					"value": "Update Topic Timestamp",
					"action": "Update topic timestamp",
					"description": "Update topic timestamp",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/t/{{$parameter[\"id\"]}}/change-timestamp.json"
						}
					}
				},
				{
					"name": "Invite To Topic",
					"value": "Invite To Topic",
					"action": "Invite to topic",
					"description": "Invite to topic",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/t/{{$parameter[\"id\"]}}/invite.json"
						}
					}
				},
				{
					"name": "Set Notification Level",
					"value": "Set Notification Level",
					"action": "Set notification level",
					"description": "Set notification level",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/t/{{$parameter[\"id\"]}}/notifications.json"
						}
					}
				},
				{
					"name": "Get Specific Posts From Topic",
					"value": "Get Specific Posts From Topic",
					"action": "Get specific posts from a topic",
					"description": "Get specific posts from a topic",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/t/{{$parameter[\"id\"]}}/posts.json"
						}
					}
				},
				{
					"name": "Update Topic Status",
					"value": "Update Topic Status",
					"action": "Update the status of a topic",
					"description": "Update the status of a topic",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/t/{{$parameter[\"id\"]}}/status.json"
						}
					}
				},
				{
					"name": "Create Topic Timer",
					"value": "Create Topic Timer",
					"action": "Create topic timer",
					"description": "Create topic timer",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/t/{{$parameter[\"id\"]}}/timer.json"
						}
					}
				},
				{
					"name": "List Top Topics",
					"value": "List Top Topics",
					"action": "Get the top topics filtered by period",
					"description": "Get the top topics filtered by period",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/top.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /latest.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Latest Topics"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Latest Topics"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Latest Topics"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"description": "Enum: `default`, `created`, `activity`, `views`, `posts`, `category`,\n`likes`, `op_likes`, `posters`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "order",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Latest Topics"
					]
				}
			}
		},
		{
			"displayName": "Ascending",
			"name": "ascending",
			"description": "Defaults to `desc`, add `ascending=true` to sort asc",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "ascending",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Latest Topics"
					]
				}
			}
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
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
						"Topics"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "PUT /t/-/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic"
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
						"Topics"
					],
					"operation": [
						"Update Topic"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic"
					]
				}
			}
		},
		{
			"displayName": "GET /t/external_id/{external_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Topic By External ID"
					]
				}
			}
		},
		{
			"displayName": "External ID",
			"name": "external_id",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Topic By External ID"
					]
				}
			}
		},
		{
			"displayName": "DELETE /t/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Remove Topic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Remove Topic"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Remove Topic"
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
						"Topics"
					],
					"operation": [
						"Remove Topic"
					]
				}
			}
		},
		{
			"displayName": "GET /t/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Topic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Topic"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Topic"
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
						"Topics"
					],
					"operation": [
						"Get Topic"
					]
				}
			}
		},
		{
			"displayName": "PUT /t/{id}/bookmark.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Bookmark Topic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Bookmark Topic"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Bookmark Topic"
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
						"Topics"
					],
					"operation": [
						"Bookmark Topic"
					]
				}
			}
		},
		{
			"displayName": "PUT /t/{id}/change-timestamp.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Timestamp"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Timestamp"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Timestamp"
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
						"Topics"
					],
					"operation": [
						"Update Topic Timestamp"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Timestamp",
			"name": "timestamp",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "timestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Timestamp"
					]
				}
			}
		},
		{
			"displayName": "POST /t/{id}/invite.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Invite To Topic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Invite To Topic"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Invite To Topic"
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
						"Topics"
					],
					"operation": [
						"Invite To Topic"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Invite To Topic"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "user",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Invite To Topic"
					]
				}
			}
		},
		{
			"displayName": "POST /t/{id}/notifications.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Set Notification Level"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Set Notification Level"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Set Notification Level"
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
						"Topics"
					],
					"operation": [
						"Set Notification Level"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Notification Level",
			"name": "notification_level",
			"type": "options",
			"default": "0",
			"options": [
				{
					"name": "0",
					"value": "0"
				},
				{
					"name": "1",
					"value": "1"
				},
				{
					"name": "2",
					"value": "2"
				},
				{
					"name": "3",
					"value": "3"
				}
			],
			"routing": {
				"send": {
					"property": "notification_level",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Set Notification Level"
					]
				}
			}
		},
		{
			"displayName": "GET /t/{id}/posts.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Specific Posts From Topic"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Specific Posts From Topic"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Specific Posts From Topic"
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
						"Topics"
					],
					"operation": [
						"Get Specific Posts From Topic"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Post Ids",
			"name": "post_ids[]",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "post_ids[]",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Get Specific Posts From Topic"
					]
				}
			}
		},
		{
			"displayName": "PUT /t/{id}/status.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Status"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Status"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Status"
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
						"Topics"
					],
					"operation": [
						"Update Topic Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Enabled",
			"name": "enabled",
			"type": "options",
			"default": "true",
			"options": [
				{
					"name": "True",
					"value": "true"
				},
				{
					"name": "False",
					"value": "false"
				}
			],
			"routing": {
				"send": {
					"property": "enabled",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Status"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Status",
			"name": "status",
			"type": "options",
			"default": "closed",
			"options": [
				{
					"name": "Closed",
					"value": "closed"
				},
				{
					"name": "Pinned",
					"value": "pinned"
				},
				{
					"name": "Pinned Globally",
					"value": "pinned_globally"
				},
				{
					"name": "Archived",
					"value": "archived"
				},
				{
					"name": "Visible",
					"value": "visible"
				}
			],
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Status"
					]
				}
			}
		},
		{
			"displayName": "Until",
			"name": "until",
			"type": "string",
			"default": "",
			"description": "Only required for `pinned` and `pinned_globally`",
			"routing": {
				"send": {
					"property": "until",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Update Topic Status"
					]
				}
			}
		},
		{
			"displayName": "POST /t/{id}/timer.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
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
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "Based On Last Post",
			"name": "based_on_last_post",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "based_on_last_post",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "Category ID",
			"name": "category_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "category_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "Status Type",
			"name": "status_type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "status_type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "Time",
			"name": "time",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "time",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"Create Topic Timer"
					]
				}
			}
		},
		{
			"displayName": "GET /top.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Top Topics"
					]
				}
			}
		},
		{
			"displayName": "API Key",
			"name": "Api-Key",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Top Topics"
					]
				}
			}
		},
		{
			"displayName": "API Username",
			"name": "Api-Username",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"request": {
					"headers": {
						"Api-Username": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Top Topics"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"description": "Enum: `all`, `yearly`, `quarterly`, `monthly`, `weekly`, `daily`",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "period",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Topics"
					],
					"operation": [
						"List Top Topics"
					]
				}
			}
		},
];
