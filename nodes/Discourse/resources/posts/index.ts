import type { INodeProperties } from 'n8n-workflow';

export const postsDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					]
				}
			},
			"options": [
				{
					"name": "Perform Post Action",
					"value": "Perform Post Action",
					"action": "Like a post and other actions",
					"description": "Like a post and other actions",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/post_actions.json"
						}
					}
				},
				{
					"name": "List Posts",
					"value": "List Posts",
					"action": "List latest posts across topics",
					"description": "List latest posts across topics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/posts.json"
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
					"name": "Delete Post",
					"value": "Delete Post",
					"action": "delete a single post",
					"description": "delete a single post",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/posts/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Get Post",
					"value": "Get Post",
					"action": "Retrieve a single post",
					"description": "Retrieve a single post",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/posts/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Update Post",
					"value": "Update Post",
					"action": "Update a single post",
					"description": "Update a single post",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/posts/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Lock Post",
					"value": "Lock Post",
					"action": "Lock a post from being edited",
					"description": "Lock a post from being edited",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/posts/{{$parameter[\"id\"]}}/locked.json"
						}
					}
				},
				{
					"name": "Post Replies",
					"value": "Post Replies",
					"action": "List replies to a post",
					"description": "List replies to a post",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/posts/{{$parameter[\"id\"]}}/replies.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /post_actions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Perform Post Action"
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
						"Posts"
					],
					"operation": [
						"Perform Post Action"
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
						"Posts"
					],
					"operation": [
						"Perform Post Action"
					]
				}
			}
		},
		{
			"displayName": "Flag Topic",
			"name": "flag_topic",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "flag_topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Perform Post Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "id",
			"type": "number",
			"default": 0,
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
						"Posts"
					],
					"operation": [
						"Perform Post Action"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Post Action Type ID",
			"name": "post_action_type_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "post_action_type_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Perform Post Action"
					]
				}
			}
		},
		{
			"displayName": "GET /posts.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"List Posts"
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
						"Posts"
					],
					"operation": [
						"List Posts"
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
						"Posts"
					],
					"operation": [
						"List Posts"
					]
				}
			}
		},
		{
			"displayName": "Before",
			"name": "before",
			"description": "Load posts with an id lower than this value. Useful for pagination.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "before",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"List Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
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
						"Posts"
					],
					"operation": [
						"Create Topic Post PM"
					]
				}
			}
		},
		{
			"displayName": "DELETE /posts/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Delete Post"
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
						"Posts"
					],
					"operation": [
						"Delete Post"
					]
				}
			}
		},
		{
			"displayName": "Force Destroy",
			"name": "force_destroy",
			"type": "boolean",
			"default": true,
			"description": "The `SiteSetting.can_permanently_delete` needs to be\nenabled first before this param can be used. Also this endpoint\nneeds to be called first without `force_destroy` and then followed\nup with a second call 5 minutes later with `force_destroy` to\npermanently delete.",
			"routing": {
				"send": {
					"property": "force_destroy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Delete Post"
					]
				}
			}
		},
		{
			"displayName": "GET /posts/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Get Post"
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
						"Posts"
					],
					"operation": [
						"Get Post"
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
						"Posts"
					],
					"operation": [
						"Get Post"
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
						"Posts"
					],
					"operation": [
						"Get Post"
					]
				}
			}
		},
		{
			"displayName": "PUT /posts/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Update Post"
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
						"Posts"
					],
					"operation": [
						"Update Post"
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
						"Posts"
					],
					"operation": [
						"Update Post"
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
						"Posts"
					],
					"operation": [
						"Update Post"
					]
				}
			}
		},
		{
			"displayName": "Post",
			"name": "post",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "post",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Update Post"
					]
				}
			}
		},
		{
			"displayName": "PUT /posts/{id}/locked.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Lock Post"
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
						"Posts"
					],
					"operation": [
						"Lock Post"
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
						"Posts"
					],
					"operation": [
						"Lock Post"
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
						"Posts"
					],
					"operation": [
						"Lock Post"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Locked",
			"name": "locked",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "locked",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Lock Post"
					]
				}
			}
		},
		{
			"displayName": "GET /posts/{id}/replies.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Posts"
					],
					"operation": [
						"Post Replies"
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
						"Posts"
					],
					"operation": [
						"Post Replies"
					]
				}
			}
		},
];
