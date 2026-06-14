import type { INodeProperties } from 'n8n-workflow';

export const invitesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					]
				}
			},
			"options": [
				{
					"name": "Create Invite",
					"value": "Create Invite",
					"action": "Create an invite",
					"description": "Create an invite",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/invites.json"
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
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /invites.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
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
						"Invites"
					],
					"operation": [
						"Create Invite"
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
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Custom Message",
			"name": "custom_message",
			"type": "string",
			"default": "",
			"description": "optional, for email invites",
			"routing": {
				"send": {
					"property": "custom_message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"type": "string",
			"default": "",
			"description": "required for email invites only",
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
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Expires At",
			"name": "expires_at",
			"type": "string",
			"default": "",
			"description": "optional, if not supplied, the invite_expiry_days site\nsetting is used",
			"routing": {
				"send": {
					"property": "expires_at",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Group ID",
			"name": "group_id",
			"type": "number",
			"default": 0,
			"description": "optional, either this or `group_names`",
			"routing": {
				"send": {
					"property": "group_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Group Names",
			"name": "group_names",
			"type": "string",
			"default": "",
			"description": "optional, either this or `group_id`",
			"routing": {
				"send": {
					"property": "group_names",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Max Redemptions Allowed",
			"name": "max_redemptions_allowed",
			"type": "number",
			"default": 1,
			"description": "optional, for link invites",
			"routing": {
				"send": {
					"property": "max_redemptions_allowed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Skip Email",
			"name": "skip_email",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "skip_email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Invites"
					],
					"operation": [
						"Create Invite"
					]
				}
			}
		},
		{
			"displayName": "Topic ID",
			"name": "topic_id",
			"type": "number",
			"default": 0,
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
						"Invites"
					],
					"operation": [
						"Create Invite"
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
						"Invites"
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
						"Invites"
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
						"Invites"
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
						"Invites"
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
						"Invites"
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
						"Invites"
					],
					"operation": [
						"Invite To Topic"
					]
				}
			}
		},
];
