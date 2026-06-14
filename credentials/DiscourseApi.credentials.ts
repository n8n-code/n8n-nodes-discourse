import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class DiscourseApi implements ICredentialType {
        name = 'N8nDevDiscourseApi';

        displayName = 'Discourse API';

        icon: Icon = { light: 'file:../nodes/Discourse/discourse.svg', dark: 'file:../nodes/Discourse/discourse.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://discourse.local',
                        required: true,
                        placeholder: 'http://discourse.local',
                        description: 'The base URL of your Discourse API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
