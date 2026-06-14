import type { INodeProperties } from 'n8n-workflow';

export const categoriesDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					]
				}
			},
			"options": [
				{
					"name": "Get Category",
					"value": "Get Category",
					"action": "Show category",
					"description": "Show category",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/c/{{$parameter[\"id\"]}}/show.json"
						}
					}
				},
				{
					"name": "List Category Topics",
					"value": "List Category Topics",
					"action": "List topics",
					"description": "List topics",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/c/{{$parameter[\"slug\"]}}/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "List Categories",
					"value": "List Categories",
					"action": "Retrieves a list of categories",
					"description": "Retrieves a list of categories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/categories.json"
						}
					}
				},
				{
					"name": "Create Category",
					"value": "Create Category",
					"action": "Creates a category",
					"description": "Creates a category",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/categories.json"
						}
					}
				},
				{
					"name": "Update Category",
					"value": "Update Category",
					"action": "Updates a category",
					"description": "Updates a category",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/categories/{{$parameter[\"id\"]}}.json"
						}
					}
				},
				{
					"name": "Get Site",
					"value": "Get Site",
					"action": "Get site info",
					"description": "Can be used to fetch all categories and subcategories",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/site.json"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /c/{id}/show.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Get Category"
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
						"Categories"
					],
					"operation": [
						"Get Category"
					]
				}
			}
		},
		{
			"displayName": "GET /c/{slug}/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"List Category Topics"
					]
				}
			}
		},
		{
			"displayName": "Slug",
			"name": "slug",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"List Category Topics"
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
						"Categories"
					],
					"operation": [
						"List Category Topics"
					]
				}
			}
		},
		{
			"displayName": "GET /categories.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"List Categories"
					]
				}
			}
		},
		{
			"displayName": "Include Subcategories",
			"name": "include_subcategories",
			"default": true,
			"type": "options",
			"options": [
				{
					"name": "True",
					"value": true
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "include_subcategories",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"List Categories"
					]
				}
			}
		},
		{
			"displayName": "POST /categories.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Allow Badges",
			"name": "allow_badges",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "allow_badges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Form Template Ids",
			"name": "form_template_ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "form_template_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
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
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Parent Category ID",
			"name": "parent_category_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "parent_category_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Search Priority",
			"name": "search_priority",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "search_priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Text Color",
			"name": "text_color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "text_color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "Topic Featured Links Allowed",
			"name": "topic_featured_links_allowed",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "topic_featured_links_allowed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Create Category"
					]
				}
			}
		},
		{
			"displayName": "PUT /categories/{id}.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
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
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Allow Badges",
			"name": "allow_badges",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "allow_badges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Color",
			"name": "color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Form Template Ids",
			"name": "form_template_ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "form_template_ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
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
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Parent Category ID",
			"name": "parent_category_id",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "parent_category_id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Permissions",
			"name": "permissions",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "permissions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Search Priority",
			"name": "search_priority",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "search_priority",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Slug",
			"name": "slug",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "slug",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Text Color",
			"name": "text_color",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "text_color",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "Topic Featured Links Allowed",
			"name": "topic_featured_links_allowed",
			"type": "boolean",
			"default": true,
			"routing": {
				"send": {
					"property": "topic_featured_links_allowed",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Update Category"
					]
				}
			}
		},
		{
			"displayName": "GET /site.json",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categories"
					],
					"operation": [
						"Get Site"
					]
				}
			}
		},
];
