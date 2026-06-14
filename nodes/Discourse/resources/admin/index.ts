import type { INodeProperties } from 'n8n-workflow';

export const adminDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					]
				}
			},
			"options": [
				{
					"name": "Admin List Users",
					"value": "Admin List Users",
					"action": "Get a list of users",
					"description": "Get a list of users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/admin/users/list/{{$parameter[\"flag\"]}}.json"
						}
					}
				},
				{
					"name": "Delete User",
					"value": "Delete User",
					"action": "Delete a user",
					"description": "Delete a user",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/admin/users/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Admin Get User",
					"value": "Admin Get User",
					"action": "Get a user by id",
					"description": "Get a user by id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/admin/users/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Anonymize User",
					"value": "Anonymize User",
					"action": "Anonymize a user",
					"description": "Anonymize a user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/admin/users/{{$parameter[\"id\"]}}/anonymize.json"
						}
					}
				},
				{
					"name": "Log Out User",
					"value": "Log Out User",
					"action": "Log a user out",
					"description": "Log a user out",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/admin/users/{{$parameter[\"id\"]}}/log_out.json"
						}
					}
				},
				{
					"name": "Silence User",
					"value": "Silence User",
					"action": "Silence a user",
					"description": "Silence a user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/admin/users/{{$parameter[\"id\"]}}/silence.json"
						}
					}
				},
				{
					"name": "Suspend User",
					"value": "Suspend User",
					"action": "Suspend a user",
					"description": "Suspend a user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/admin/users/{{$parameter[\"id\"]}}/suspend.json"
						}
					}
				},
				{
					"name": "Refresh Gravatar",
					"value": "Refresh Gravatar",
					"action": "Refresh gravatar",
					"description": "Refresh gravatar",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/user_avatar/{{$parameter[\"username\"]}}/refresh_gravatar.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /admin/users/list/{flag}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Admin List Users"
					]
				}
			}
		},
		{
			"displayName": "Flag",
			"name": "flag",
			"required": true,
			"default": "active",
			"type": "options",
			"options": [
				{
					"name": "Active",
					"value": "active"
				},
				{
					"name": "New",
					"value": "new"
				},
				{
					"name": "Staff",
					"value": "staff"
				},
				{
					"name": "Suspended",
					"value": "suspended"
				},
				{
					"name": "Blocked",
					"value": "blocked"
				},
				{
					"name": "Suspect",
					"value": "suspect"
				}
			],
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Admin List Users"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"default": "created",
			"type": "options",
			"options": [
				{
					"name": "Created",
					"value": "created"
				},
				{
					"name": "Last Emailed",
					"value": "last_emailed"
				},
				{
					"name": "Seen",
					"value": "seen"
				},
				{
					"name": "Username",
					"value": "username"
				},
				{
					"name": "Email",
					"value": "email"
				},
				{
					"name": "Trust Level",
					"value": "trust_level"
				},
				{
					"name": "Days Visited",
					"value": "days_visited"
				},
				{
					"name": "Posts Read",
					"value": "posts_read"
				},
				{
					"name": "Topics Viewed",
					"value": "topics_viewed"
				},
				{
					"name": "Posts",
					"value": "posts"
				},
				{
					"name": "Read Time",
					"value": "read_time"
				}
			],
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
						"Admin"
					],
					"operation": [
						"Admin List Users"
					]
				}
			}
		},
		{
			"displayName": "Asc",
			"name": "asc",
			"default": "true",
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": "true"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "asc",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Admin List Users"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Admin List Users"
					]
				}
			}
		},
		{
			"displayName": "Show Emails",
			"name": "show_emails",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "show_emails",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Admin List Users"
					]
				}
			}
		},
		{
			"displayName": "DELETE /admin/users/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Delete User"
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
						"Admin"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Block Email",
			"name": "block_email",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "block_email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Block Ip",
			"name": "block_ip",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "block_ip",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Block Urls",
			"name": "block_urls",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "block_urls",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Delete Posts",
			"name": "delete_posts",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "delete_posts",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "GET /admin/users/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Admin Get User"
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
						"Admin"
					],
					"operation": [
						"Admin Get User"
					]
				}
			}
		},
		{
			"displayName": "PUT /admin/users/{id}/anonymize.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Anonymize User"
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
						"Admin"
					],
					"operation": [
						"Anonymize User"
					]
				}
			}
		},
		{
			"displayName": "POST /admin/users/{id}/log_out.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Log Out User"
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
						"Admin"
					],
					"operation": [
						"Log Out User"
					]
				}
			}
		},
		{
			"displayName": "PUT /admin/users/{id}/silence.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Silence User"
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
						"Admin"
					],
					"operation": [
						"Silence User"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "Will send an email with this message when present",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Silence User"
					]
				}
			}
		},
		{
			"displayName": "Post Action",
			"name": "post_action",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "post_action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Silence User"
					]
				}
			}
		},
		{
			"displayName": "Reason",
			"name": "reason",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "reason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Silence User"
					]
				}
			}
		},
		{
			"displayName": "Silenced Till",
			"name": "silenced_till",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "silenced_till",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Silence User"
					]
				}
			}
		},
		{
			"displayName": "PUT /admin/users/{id}/suspend.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Suspend User"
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
						"Admin"
					],
					"operation": [
						"Suspend User"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"description": "Will send an email with this message when present",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Suspend User"
					]
				}
			}
		},
		{
			"displayName": "Post Action",
			"name": "post_action",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "post_action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Suspend User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Reason",
			"name": "reason",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "reason",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Suspend User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Suspend Until",
			"name": "suspend_until",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "suspend_until",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Suspend User"
					]
				}
			}
		},
		{
			"displayName": "POST /user_avatar/{username}/refresh_gravatar.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Admin"
					],
					"operation": [
						"Refresh Gravatar"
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
						"Admin"
					],
					"operation": [
						"Refresh Gravatar"
					]
				}
			}
		},
];
