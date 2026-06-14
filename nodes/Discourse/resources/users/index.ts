import type { INodeProperties } from 'n8n-workflow';

export const usersDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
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
					"name": "List Users Public",
					"value": "List Users Public",
					"action": "Get a public list of users",
					"description": "Get a public list of users",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/directory_items.json"
						}
					}
				},
				{
					"name": "Send Password Reset Email",
					"value": "Send Password Reset Email",
					"action": "Send password reset email",
					"description": "Send password reset email",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/session/forgot_password.json"
						}
					}
				},
				{
					"name": "Get User External ID",
					"value": "Get User External ID",
					"action": "Get a user by external_id",
					"description": "Get a user by external_id",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/u/by-external/{{$parameter[\"external_id\"]}}.json"
						}
					}
				},
				{
					"name": "Get User Identiy Provider External ID",
					"value": "Get User Identiy Provider External ID",
					"action": "Get a user by identity provider external ID",
					"description": "Get a user by identity provider external ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/u/by-external/{{$parameter[\"provider\"]}}/{{$parameter[\"external_id\"]}}.json"
						}
					}
				},
				{
					"name": "Get User",
					"value": "Get User",
					"action": "Get a single user by username",
					"description": "Get a single user by username",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/u/{{$parameter[\"username\"]}}.json"
						}
					}
				},
				{
					"name": "Update User",
					"value": "Update User",
					"action": "Update a user",
					"description": "Update a user",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/u/{{$parameter[\"username\"]}}.json"
						}
					}
				},
				{
					"name": "Get User Emails",
					"value": "Get User Emails",
					"action": "Get email addresses belonging to a user",
					"description": "Get email addresses belonging to a user",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/u/{{$parameter[\"username\"]}}/emails.json"
						}
					}
				},
				{
					"name": "Update Avatar",
					"value": "Update Avatar",
					"action": "Update avatar",
					"description": "Update avatar",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/u/{{$parameter[\"username\"]}}/preferences/avatar/pick.json"
						}
					}
				},
				{
					"name": "Update Email",
					"value": "Update Email",
					"action": "Update email",
					"description": "Update email",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/u/{{$parameter[\"username\"]}}/preferences/email.json"
						}
					}
				},
				{
					"name": "Update Username",
					"value": "Update Username",
					"action": "Update username",
					"description": "Update username",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/u/{{$parameter[\"username\"]}}/preferences/username.json"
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
				},
				{
					"name": "List User Actions",
					"value": "List User Actions",
					"action": "Get a list of user actions",
					"description": "Get a list of user actions",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/user_actions.json"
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
				},
				{
					"name": "Create User",
					"value": "Create User",
					"action": "Creates a user",
					"description": "Creates a user",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/users.json"
						}
					}
				},
				{
					"name": "Change Password",
					"value": "Change Password",
					"action": "Change password",
					"description": "Change password",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/users/password-reset/{{$parameter[\"token\"]}}.json"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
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
						"Users"
					],
					"operation": [
						"Suspend User"
					]
				}
			}
		},
		{
			"displayName": "GET /directory_items.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"List Users Public"
					]
				}
			}
		},
		{
			"displayName": "Period",
			"name": "period",
			"required": true,
			"default": "daily",
			"type": "options",
			"options": [
				{
					"name": "Daily",
					"value": "daily"
				},
				{
					"name": "Weekly",
					"value": "weekly"
				},
				{
					"name": "Monthly",
					"value": "monthly"
				},
				{
					"name": "Quarterly",
					"value": "quarterly"
				},
				{
					"name": "Yearly",
					"value": "yearly"
				},
				{
					"name": "All",
					"value": "all"
				}
			],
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
						"Users"
					],
					"operation": [
						"List Users Public"
					]
				}
			}
		},
		{
			"displayName": "Order",
			"name": "order",
			"required": true,
			"default": "likes_received",
			"type": "options",
			"options": [
				{
					"name": "Likes Received",
					"value": "likes_received"
				},
				{
					"name": "Likes Given",
					"value": "likes_given"
				},
				{
					"name": "Topic Count",
					"value": "topic_count"
				},
				{
					"name": "Post Count",
					"value": "post_count"
				},
				{
					"name": "Topics Entered",
					"value": "topics_entered"
				},
				{
					"name": "Posts Read",
					"value": "posts_read"
				},
				{
					"name": "Days Visited",
					"value": "days_visited"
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
						"Users"
					],
					"operation": [
						"List Users Public"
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
						"Users"
					],
					"operation": [
						"List Users Public"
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
						"Users"
					],
					"operation": [
						"List Users Public"
					]
				}
			}
		},
		{
			"displayName": "POST /session/forgot_password.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Send Password Reset Email"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Login",
			"name": "login",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "login",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Send Password Reset Email"
					]
				}
			}
		},
		{
			"displayName": "GET /u/by-external/{external_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User External ID"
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
						"Users"
					],
					"operation": [
						"Get User External ID"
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
						"Users"
					],
					"operation": [
						"Get User External ID"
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
						"Users"
					],
					"operation": [
						"Get User External ID"
					]
				}
			}
		},
		{
			"displayName": "GET /u/by-external/{provider}/{external_id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User Identiy Provider External ID"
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
						"Users"
					],
					"operation": [
						"Get User Identiy Provider External ID"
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
						"Users"
					],
					"operation": [
						"Get User Identiy Provider External ID"
					]
				}
			}
		},
		{
			"displayName": "Provider",
			"name": "provider",
			"required": true,
			"description": "Authentication provider name. Can be found in the provider callback\nURL: `/auth/{provider}/callback`",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User Identiy Provider External ID"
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
						"Users"
					],
					"operation": [
						"Get User Identiy Provider External ID"
					]
				}
			}
		},
		{
			"displayName": "GET /u/{username}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User"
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
						"Users"
					],
					"operation": [
						"Get User"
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
						"Users"
					],
					"operation": [
						"Get User"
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
						"Users"
					],
					"operation": [
						"Get User"
					]
				}
			}
		},
		{
			"displayName": "PUT /u/{username}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update User"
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
						"Users"
					],
					"operation": [
						"Update User"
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
						"Users"
					],
					"operation": [
						"Update User"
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
						"Users"
					],
					"operation": [
						"Update User"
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
						"Users"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "External Ids",
			"name": "external_ids",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "external_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update User"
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
						"Users"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update User"
					]
				}
			}
		},
		{
			"displayName": "GET /u/{username}/emails.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Get User Emails"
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
						"Users"
					],
					"operation": [
						"Get User Emails"
					]
				}
			}
		},
		{
			"displayName": "PUT /u/{username}/preferences/avatar/pick.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update Avatar"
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
						"Users"
					],
					"operation": [
						"Update Avatar"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "type",
			"type": "options",
			"default": "uploaded",
			"options": [
				{
					"name": "Uploaded",
					"value": "uploaded"
				},
				{
					"name": "Custom",
					"value": "custom"
				},
				{
					"name": "Gravatar",
					"value": "gravatar"
				},
				{
					"name": "System",
					"value": "system"
				}
			],
			"routing": {
				"send": {
					"property": "type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update Avatar"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Upload ID",
			"name": "upload_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "upload_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update Avatar"
					]
				}
			}
		},
		{
			"displayName": "PUT /u/{username}/preferences/email.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update Email"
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
						"Users"
					],
					"operation": [
						"Update Email"
					]
				}
			}
		},
		{
			"required": true,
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
						"Users"
					],
					"operation": [
						"Update Email"
					]
				}
			}
		},
		{
			"displayName": "PUT /u/{username}/preferences/username.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update Username"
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
						"Users"
					],
					"operation": [
						"Update Username"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "New Username",
			"name": "new_username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "new_username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Update Username"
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
						"Users"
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
						"Users"
					],
					"operation": [
						"List User Badges"
					]
				}
			}
		},
		{
			"displayName": "GET /user_actions.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"List User Actions"
					]
				}
			}
		},
		{
			"displayName": "Offset",
			"name": "offset",
			"required": true,
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "offset",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"List User Actions"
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
			"routing": {
				"send": {
					"type": "query",
					"property": "username",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"List User Actions"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "filter",
			"required": true,
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"List User Actions"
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
						"Users"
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
						"Users"
					],
					"operation": [
						"Refresh Gravatar"
					]
				}
			}
		},
		{
			"displayName": "POST /users.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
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
						"Users"
					],
					"operation": [
						"Create User"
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
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Active",
			"name": "active",
			"type": "boolean",
			"default": true,
			"description": "This param requires an api key in the request header\nor it will be ignored",
			"routing": {
				"send": {
					"property": "active",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Approved",
			"name": "approved",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "approved",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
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
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "External Ids",
			"name": "external_ids",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "external_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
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
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "User Fields 1",
			"name": "user_fields[1]",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "user_fields[1]",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "PUT /users/password-reset/{token}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Change Password"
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
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "password",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Username",
			"name": "username",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "username",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Users"
					],
					"operation": [
						"Change Password"
					]
				}
			}
		},
];
