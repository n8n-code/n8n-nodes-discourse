import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { backupsDescription } from './resources/backups';
import { badgesDescription } from './resources/badges';
import { groupsDescription } from './resources/groups';
import { usersDescription } from './resources/users';
import { adminDescription } from './resources/admin';
import { categoriesDescription } from './resources/categories';
import { invitesDescription } from './resources/invites';
import { topicsDescription } from './resources/topics';
import { notificationsDescription } from './resources/notifications';
import { postsDescription } from './resources/posts';
import { privateMessagesDescription } from './resources/private-messages';
import { searchDescription } from './resources/search';
import { siteDescription } from './resources/site';
import { tagsDescription } from './resources/tags';
import { uploadsDescription } from './resources/uploads';

export class Discourse implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Discourse',
                name: 'N8nDevDiscourse',
                icon: { light: 'file:./discourse.svg', dark: 'file:./discourse.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Discourse API usage documentation.',
                defaults: { name: 'Discourse' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevDiscourseApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Backups",
					"value": "Backups",
					"description": ""
				},
				{
					"name": "Badges",
					"value": "Badges",
					"description": ""
				},
				{
					"name": "Groups",
					"value": "Groups",
					"description": ""
				},
				{
					"name": "Users",
					"value": "Users",
					"description": ""
				},
				{
					"name": "Admin",
					"value": "Admin",
					"description": ""
				},
				{
					"name": "Categories",
					"value": "Categories",
					"description": ""
				},
				{
					"name": "Invites",
					"value": "Invites",
					"description": ""
				},
				{
					"name": "Topics",
					"value": "Topics",
					"description": ""
				},
				{
					"name": "Notifications",
					"value": "Notifications",
					"description": ""
				},
				{
					"name": "Posts",
					"value": "Posts",
					"description": ""
				},
				{
					"name": "Private Messages",
					"value": "Private Messages",
					"description": ""
				},
				{
					"name": "Search",
					"value": "Search",
					"description": ""
				},
				{
					"name": "Site",
					"value": "Site",
					"description": ""
				},
				{
					"name": "Tags",
					"value": "Tags",
					"description": ""
				},
				{
					"name": "Uploads",
					"value": "Uploads",
					"description": ""
				}
			],
			"default": ""
		},
		...backupsDescription,
		...badgesDescription,
		...groupsDescription,
		...usersDescription,
		...adminDescription,
		...categoriesDescription,
		...invitesDescription,
		...topicsDescription,
		...notificationsDescription,
		...postsDescription,
		...privateMessagesDescription,
		...searchDescription,
		...siteDescription,
		...tagsDescription,
		...uploadsDescription
                ],
        };
}
