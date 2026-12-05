// Gerado por npm run contracts:generate. Não editar manualmente.
export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };

export interface paths {
    "/api/v1/tenants/{tenant_id}/agent": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Agent */
        get: operations["get_agent_api_v1_tenants__tenant_id__agent_get"];
        /** Save Agent */
        put: operations["save_agent_api_v1_tenants__tenant_id__agent_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Versions */
        get: operations["versions_api_v1_tenants__tenant_id__agent_versions_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/pilot-policy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Policy */
        get: operations["get_policy_api_v1_tenants__tenant_id__agent_pilot_policy_get"];
        /** Save Policy */
        put: operations["save_policy_api_v1_tenants__tenant_id__agent_pilot_policy_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/versions/{version_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Version */
        get: operations["get_version_api_v1_tenants__tenant_id__agent_versions__version_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/simulations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Simulations */
        get: operations["list_simulations_api_v1_tenants__tenant_id__agent_simulations_get"];
        put?: never;
        /** Simulate */
        post: operations["simulate_api_v1_tenants__tenant_id__agent_simulations_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/simulations/{run_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Simulation */
        get: operations["get_simulation_api_v1_tenants__tenant_id__agent_simulations__run_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/activate": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Activate */
        post: operations["activate_api_v1_tenants__tenant_id__agent_activate_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/pause": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Pause */
        post: operations["pause_api_v1_tenants__tenant_id__agent_pause_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/turns": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Turns */
        get: operations["list_turns_api_v1_tenants__tenant_id__agent_turns_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/agent/turns/{turn_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Turn */
        get: operations["get_turn_api_v1_tenants__tenant_id__agent_turns__turn_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/health": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Health */
        get: operations["health_health_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/ready": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Ready */
        get: operations["ready_ready_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/activation/request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Activation Request */
        post: operations["activation_request_api_v1_auth_activation_request_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/activation/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Activation Confirm */
        post: operations["activation_confirm_api_v1_auth_activation_confirm_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/login": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Login */
        post: operations["login_api_v1_auth_login_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/me": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Me */
        get: operations["me_api_v1_auth_me_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/logout": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Logout */
        post: operations["logout_api_v1_auth_logout_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/recovery/request": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Recovery Request */
        post: operations["recovery_request_api_v1_auth_recovery_request_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/auth/recovery/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Recovery Confirm */
        post: operations["recovery_confirm_api_v1_auth_recovery_confirm_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Tenants */
        get: operations["tenants_api_v1_tenants_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/context": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Context */
        get: operations["context_api_v1_tenants__tenant_id__context_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Properties */
        get: operations["properties_api_v1_tenants__tenant_id__properties_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/members": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Members */
        get: operations["members_api_v1_tenants__tenant_id__members_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/invitations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Invitations */
        get: operations["invitations_api_v1_tenants__tenant_id__invitations_get"];
        put?: never;
        /** Create Invitation */
        post: operations["create_invitation_api_v1_tenants__tenant_id__invitations_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/invitations/{invitation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        /** Cancel Invitation */
        delete: operations["cancel_invitation_api_v1_tenants__tenant_id__invitations__invitation_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/invitations/accept": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Accept Invitation */
        post: operations["accept_invitation_api_v1_invitations_accept_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/members/{membership_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        /** Update Member */
        patch: operations["update_member_api_v1_tenants__tenant_id__members__membership_id__patch"];
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/owner-transfer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Transfer Owner */
        post: operations["transfer_owner_api_v1_tenants__tenant_id__owner_transfer_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/files": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Upload File */
        post: operations["upload_file_api_v1_tenants__tenant_id__files_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/files/{file_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get File Metadata */
        get: operations["get_file_metadata_api_v1_tenants__tenant_id__files__file_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/files/{file_id}/content": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get File Content */
        get: operations["get_file_content_api_v1_tenants__tenant_id__files__file_id__content_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/text": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Document Text */
        post: operations["create_document_text_api_v1_tenants__tenant_id__knowledge_documents_text_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/upload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Document Upload */
        post: operations["create_document_upload_api_v1_tenants__tenant_id__knowledge_documents_upload_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/text": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Document Version Text */
        post: operations["create_document_version_text_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_text_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/upload": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Document Version Upload */
        post: operations["create_document_version_upload_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_upload_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Documents */
        get: operations["list_documents_api_v1_tenants__tenant_id__knowledge_documents_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Document */
        get: operations["get_document_api_v1_tenants__tenant_id__knowledge_documents__document_id__get"];
        put?: never;
        post?: never;
        /** Delete Document */
        delete: operations["delete_document_api_v1_tenants__tenant_id__knowledge_documents__document_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Document Versions */
        get: operations["list_document_versions_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_number}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Document Version */
        get: operations["get_document_version_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_number__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_number}/chunks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Document Chunks */
        get: operations["list_document_chunks_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_number__chunks_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_number}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Document Ingestion */
        post: operations["retry_document_ingestion_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_number__retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/metadata": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Metadata Version */
        post: operations["create_metadata_version_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_metadata_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/publish": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request Document Publication */
        post: operations["request_document_publication_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__publish_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/publish/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Document Publication */
        post: operations["retry_document_publication_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__publish_retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/publication": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Document Publication Status */
        get: operations["get_document_publication_status_api_v1_tenants__tenant_id__knowledge_documents__document_id__publication_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/reindex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request Document Version Reindex */
        post: operations["request_document_version_reindex_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__reindex_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/reindex/{job_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Document Version Reindex */
        post: operations["retry_document_version_reindex_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__reindex__job_id__retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/versions/{version_id}/reindex/{job_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Document Version Reindex Status */
        get: operations["get_document_version_reindex_status_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__reindex__job_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/vector-indexes/reindex": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request Index Reindex */
        post: operations["request_index_reindex_api_v1_tenants__tenant_id__knowledge_vector_indexes_reindex_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/vector-indexes/reindex/{operation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Index Reindex Status */
        get: operations["get_index_reindex_status_api_v1_tenants__tenant_id__knowledge_vector_indexes_reindex__operation_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/vector-indexes/reindex/{operation_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Index Reindex */
        post: operations["retry_index_reindex_api_v1_tenants__tenant_id__knowledge_vector_indexes_reindex__operation_id__retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/vector-indexes/{vector_index_id}/cleanups": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Index Cleanups */
        get: operations["list_index_cleanups_api_v1_tenants__tenant_id__knowledge_vector_indexes__vector_index_id__cleanups_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/vector-indexes/{vector_index_id}/cleanups/{cleanup_job_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Index Cleanup Status */
        get: operations["get_index_cleanup_status_api_v1_tenants__tenant_id__knowledge_vector_indexes__vector_index_id__cleanups__cleanup_job_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/vector-indexes/{vector_index_id}/cleanups/{cleanup_job_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Index Cleanup */
        post: operations["retry_index_cleanup_api_v1_tenants__tenant_id__knowledge_vector_indexes__vector_index_id__cleanups__cleanup_job_id__retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/archive": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Archive Document */
        post: operations["archive_document_api_v1_tenants__tenant_id__knowledge_documents__document_id__archive_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/cleanup/{cleanup_job_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Document Cleanup */
        post: operations["retry_document_cleanup_api_v1_tenants__tenant_id__knowledge_documents__document_id__cleanup__cleanup_job_id__retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/documents/{document_id}/operations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Document Operations */
        get: operations["list_document_operations_api_v1_tenants__tenant_id__knowledge_documents__document_id__operations_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge/search": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Search Knowledge Sources */
        post: operations["search_knowledge_sources_api_v1_tenants__tenant_id__knowledge_search_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/branding": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Branding */
        get: operations["read_branding_api_v1_tenants__tenant_id__branding_get"];
        /** Save Branding */
        put: operations["save_branding_api_v1_tenants__tenant_id__branding_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/branding/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Preview Branding */
        post: operations["preview_branding_api_v1_tenants__tenant_id__branding_preview_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/branding/reset": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reset Branding */
        post: operations["reset_branding_api_v1_tenants__tenant_id__branding_reset_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/data-requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Data Requests */
        get: operations["list_data_requests_api_v1_tenants__tenant_id__data_requests_get"];
        put?: never;
        /** Request Data Lifecycle */
        post: operations["request_data_lifecycle_api_v1_tenants__tenant_id__data_requests_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/closure-readiness": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Closure Readiness */
        get: operations["read_closure_readiness_api_v1_tenants__tenant_id__closure_readiness_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/ai-retention-readiness": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Ai Retention Readiness */
        get: operations["read_ai_retention_readiness_api_v1_tenants__tenant_id__ai_retention_readiness_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/knowledge-retention-readiness": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Knowledge Retention Readiness */
        get: operations["read_knowledge_retention_readiness_api_v1_tenants__tenant_id__knowledge_retention_readiness_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversation-retention-readiness": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Conversation Retention Readiness */
        get: operations["read_conversation_retention_readiness_api_v1_tenants__tenant_id__conversation_retention_readiness_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/closures": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirm Closure */
        post: operations["confirm_closure_api_v1_tenants__tenant_id__closures_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/closures/{closure_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Closure */
        get: operations["get_closure_api_v1_tenants__tenant_id__closures__closure_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/closures/{closure_id}/withdraw": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Withdraw Closure */
        post: operations["withdraw_closure_api_v1_tenants__tenant_id__closures__closure_id__withdraw_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/exports/confirmations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirm Export */
        post: operations["confirm_export_api_v1_tenants__tenant_id__exports_confirmations_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/exports": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request Export */
        post: operations["request_export_api_v1_tenants__tenant_id__exports_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/exports/{job_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Export */
        get: operations["get_export_api_v1_tenants__tenant_id__exports__job_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/exports/{job_id}/download-access": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Issue Export Download Access */
        post: operations["issue_export_download_access_api_v1_tenants__tenant_id__exports__job_id__download_access_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/exports/{job_id}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Download Export */
        get: operations["download_export_api_v1_tenants__tenant_id__exports__job_id__download_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/support-grants": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Support */
        get: operations["list_support_api_v1_tenants__tenant_id__support_grants_get"];
        put?: never;
        /** Grant Support */
        post: operations["grant_support_api_v1_tenants__tenant_id__support_grants_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/support-grants/{grant_id}/revoke": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Revoke Support */
        post: operations["revoke_support_api_v1_tenants__tenant_id__support_grants__grant_id__revoke_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Profile */
        get: operations["read_support_profile_api_v1_support_tenants__tenant_id__grants__grant_id__profile_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/catalog/{kind}/{item_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Catalog */
        get: operations["read_support_catalog_api_v1_support_tenants__tenant_id__grants__grant_id__catalog__kind___item_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/reservations/{kind}/{item_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Reservation */
        get: operations["read_support_reservation_api_v1_support_tenants__tenant_id__grants__grant_id__reservations__kind___item_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/knowledge/documents/{document_id}/versions/{version_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Knowledge Version */
        get: operations["read_support_knowledge_version_api_v1_support_tenants__tenant_id__grants__grant_id__knowledge_documents__document_id__versions__version_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Channel */
        get: operations["read_support_channel_api_v1_support_tenants__tenant_id__grants__grant_id__channels__channel_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/conversations/{conversation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Conversation */
        get: operations["read_support_conversation_api_v1_support_tenants__tenant_id__grants__grant_id__conversations__conversation_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/support/tenants/{tenant_id}/grants/{grant_id}/conversations/{conversation_id}/messages/{message_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Support Message */
        get: operations["read_support_message_api_v1_support_tenants__tenant_id__grants__grant_id__conversations__conversation_id__messages__message_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/channels": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Channels */
        get: operations["list_channels_api_v1_tenants__tenant_id__channels_get"];
        put?: never;
        /** Create Channel */
        post: operations["create_channel_api_v1_tenants__tenant_id__channels_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/channels/{channel_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Channel */
        get: operations["get_channel_api_v1_tenants__tenant_id__channels__channel_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/channels/{channel_id}/connections": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Configure Connection */
        post: operations["configure_connection_api_v1_tenants__tenant_id__channels__channel_id__connections_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/channels/{channel_id}/disconnect": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Disconnect Channel */
        post: operations["disconnect_channel_api_v1_tenants__tenant_id__channels__channel_id__disconnect_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/twilio/{connection_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Receive Twilio Webhook */
        post: operations["receive_twilio_webhook_webhooks_twilio__connection_id__post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/webhooks/twilio/{connection_id}/messages/{message_id}/dispatches/{dispatch_id}/status": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Receive Twilio Delivery Status */
        post: operations["receive_twilio_delivery_status_webhooks_twilio__connection_id__messages__message_id__dispatches__dispatch_id__status_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/resource-types": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Resource Types */
        get: operations["list_resource_types_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types_get"];
        put?: never;
        /** Create Resource Type */
        post: operations["create_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/resource-types/{resource_type_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Resource Type */
        get: operations["get_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types__resource_type_id__get"];
        /** Update Resource Type */
        put: operations["update_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types__resource_type_id__put"];
        post?: never;
        /** Archive Resource Type */
        delete: operations["archive_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types__resource_type_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/resources": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Resources */
        get: operations["list_resources_api_v1_tenants__tenant_id__properties__property_id__catalog_resources_get"];
        put?: never;
        /** Create Resource */
        post: operations["create_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/resources/{resource_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Resource */
        get: operations["get_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources__resource_id__get"];
        /** Update Resource */
        put: operations["update_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources__resource_id__put"];
        post?: never;
        /** Archive Resource */
        delete: operations["archive_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources__resource_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/services": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Services */
        get: operations["list_services_api_v1_tenants__tenant_id__properties__property_id__catalog_services_get"];
        put?: never;
        /** Create Service */
        post: operations["create_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/services/{service_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Service */
        get: operations["get_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services__service_id__get"];
        /** Update Service */
        put: operations["update_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services__service_id__put"];
        post?: never;
        /** Archive Service */
        delete: operations["archive_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services__service_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/agenda": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Agenda */
        get: operations["agenda_api_v1_tenants__tenant_id__properties__property_id__bookings_agenda_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/resources/{resource_id}/availability": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Availability */
        get: operations["availability_api_v1_tenants__tenant_id__properties__property_id__bookings_resources__resource_id__availability_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/blocks": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Create Block */
        post: operations["create_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/blocks/{allocation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Block */
        get: operations["get_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__get"];
        /** Update Block */
        put: operations["update_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/blocks/{allocation_id}/release": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Release Block */
        post: operations["release_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__release_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/blocks/{allocation_id}/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Block History */
        get: operations["block_history_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__history_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/requests": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Requests */
        get: operations["list_requests_api_v1_tenants__tenant_id__properties__property_id__bookings_requests_get"];
        put?: never;
        /** Create Request */
        post: operations["create_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/requests/{request_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Request */
        get: operations["get_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__get"];
        /** Update Request */
        put: operations["update_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/requests/{request_id}/assign": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Assign Request */
        post: operations["assign_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__assign_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/requests/{request_id}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Close Request */
        post: operations["close_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__close_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/operations/{operation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Operation */
        get: operations["get_operation_api_v1_tenants__tenant_id__properties__property_id__bookings_operations__operation_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/operations/{operation_id}/retry": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Retry Operation */
        post: operations["retry_operation_api_v1_tenants__tenant_id__properties__property_id__bookings_operations__operation_id__retry_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/requests/{request_id}/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Request History */
        get: operations["request_history_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__history_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/communications/{communication_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Communication Status */
        get: operations["communication_status_api_v1_tenants__tenant_id__properties__property_id__bookings_communications__communication_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/communications/{communication_id}/prepare": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Prepare Communication */
        post: operations["prepare_communication_api_v1_tenants__tenant_id__properties__property_id__bookings_communications__communication_id__prepare_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/{booking_id}/communications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Booking Communications */
        get: operations["booking_communications_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__communications_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/requests/{request_id}/communications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Request Communications */
        get: operations["request_communications_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__communications_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/preview": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Preview Booking */
        post: operations["preview_booking_api_v1_tenants__tenant_id__properties__property_id__bookings_preview_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Bookings */
        get: operations["list_bookings_api_v1_tenants__tenant_id__properties__property_id__bookings_get"];
        put?: never;
        /** Create Booking */
        post: operations["create_booking_api_v1_tenants__tenant_id__properties__property_id__bookings_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/{booking_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Booking */
        get: operations["get_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__get"];
        /** Amend Booking */
        put: operations["amend_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/{booking_id}/confirm": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Confirm Booking */
        post: operations["confirm_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__confirm_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/{booking_id}/cancel": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Cancel Booking */
        post: operations["cancel_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__cancel_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/{booking_id}/items": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Booking Items */
        get: operations["booking_items_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__items_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/bookings/{booking_id}/history": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Booking History */
        get: operations["booking_history_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__history_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/rates": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Rates */
        get: operations["list_rates_api_v1_tenants__tenant_id__properties__property_id__catalog_rates_get"];
        put?: never;
        /** Create Rate */
        post: operations["create_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/rates/{rate_rule_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Rate */
        get: operations["get_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates__rate_rule_id__get"];
        /** Update Rate */
        put: operations["update_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates__rate_rule_id__put"];
        post?: never;
        /** Archive Rate */
        delete: operations["archive_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates__rate_rule_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/policies": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Policies */
        get: operations["list_policies_api_v1_tenants__tenant_id__properties__property_id__catalog_policies_get"];
        put?: never;
        /** Create Policy */
        post: operations["create_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/policies/{policy_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Policy */
        get: operations["get_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies__policy_id__get"];
        /** Update Policy */
        put: operations["update_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies__policy_id__put"];
        post?: never;
        /** Archive Policy */
        delete: operations["archive_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies__policy_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/price": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Price */
        get: operations["price_api_v1_tenants__tenant_id__properties__property_id__catalog_price_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/media": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Media */
        get: operations["list_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media_get"];
        put?: never;
        /** Create Media */
        post: operations["create_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/media/{media_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Media */
        get: operations["get_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__get"];
        /** Update Media */
        put: operations["update_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__put"];
        post?: never;
        /** Archive Media */
        delete: operations["archive_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__delete"];
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/catalog/media/{media_id}/content": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Media Content */
        get: operations["get_media_content_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__content_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/properties/{property_id}/profile": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Profile */
        get: operations["read_profile_api_v1_tenants__tenant_id__properties__property_id__profile_get"];
        /** Save Profile */
        put: operations["save_profile_api_v1_tenants__tenant_id__properties__property_id__profile_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/assume": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Assume */
        post: operations["assume_api_v1_tenants__tenant_id__conversations__conversation_id__assume_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/release": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Release */
        post: operations["release_api_v1_tenants__tenant_id__conversations__conversation_id__release_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/transfer": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Transfer */
        post: operations["transfer_api_v1_tenants__tenant_id__conversations__conversation_id__transfer_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/handoff": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Handoff */
        post: operations["handoff_api_v1_tenants__tenant_id__conversations__conversation_id__handoff_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/close": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Close */
        post: operations["close_api_v1_tenants__tenant_id__conversations__conversation_id__close_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/reopen": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Reopen */
        post: operations["reopen_api_v1_tenants__tenant_id__conversations__conversation_id__reopen_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/notes": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Add Note */
        post: operations["add_note_api_v1_tenants__tenant_id__conversations__conversation_id__notes_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversation-policy": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Policy */
        get: operations["get_policy_api_v1_tenants__tenant_id__conversation_policy_get"];
        /** Update Policy */
        put: operations["update_policy_api_v1_tenants__tenant_id__conversation_policy_put"];
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Conversations */
        get: operations["list_conversations_api_v1_tenants__tenant_id__conversations_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Conversation */
        get: operations["get_conversation_api_v1_tenants__tenant_id__conversations__conversation_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Messages */
        get: operations["list_messages_api_v1_tenants__tenant_id__conversations__conversation_id__messages_get"];
        put?: never;
        /** Send Text */
        post: operations["send_text_api_v1_tenants__tenant_id__conversations__conversation_id__messages_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/events": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Events */
        get: operations["list_events_api_v1_tenants__tenant_id__conversations__conversation_id__events_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/contacts": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Contacts */
        get: operations["list_contacts_api_v1_tenants__tenant_id__contacts_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/contacts/{contact_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Get Contact */
        get: operations["get_contact_api_v1_tenants__tenant_id__contacts__contact_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/notifications": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Notifications */
        get: operations["list_notifications_api_v1_tenants__tenant_id__notifications_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/notifications/{notification_id}/read": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Mark Notification Read */
        post: operations["mark_notification_read_api_v1_tenants__tenant_id__notifications__notification_id__read_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages/attachment": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Upload Attachment */
        post: operations["upload_attachment_api_v1_tenants__tenant_id__conversations__conversation_id__messages_attachment_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages/commercial-media": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Select Commercial Media */
        post: operations["select_commercial_media_api_v1_tenants__tenant_id__conversations__conversation_id__messages_commercial_media_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages/{message_id}/attachments": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** List Attachments */
        get: operations["list_attachments_api_v1_tenants__tenant_id__conversations__conversation_id__messages__message_id__attachments_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages/{message_id}/attachments/{attachment_id}/content": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Read Attachment Content */
        get: operations["read_attachment_content_api_v1_tenants__tenant_id__conversations__conversation_id__messages__message_id__attachments__attachment_id__content_get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/api/v1/tenants/{tenant_id}/conversations/{conversation_id}/messages/{message_id}/media/{index}/download": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        get?: never;
        put?: never;
        /** Request Received Download */
        post: operations["request_received_download_api_v1_tenants__tenant_id__conversations__conversation_id__messages__message_id__media__index__download_post"];
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
    "/media/twilio/attachments/{attachment_id}": {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        /** Fetch Provider Media */
        get: operations["fetch_provider_media_media_twilio_attachments__attachment_id__get"];
        put?: never;
        post?: never;
        delete?: never;
        options?: never;
        head?: never;
        patch?: never;
        trace?: never;
    };
}
export type webhooks = Record<string, never>;
export interface components {
    schemas: {
        /** AcceptInvitationInput */
        AcceptInvitationInput: {
            /** Token */
            token: string;
            /** Name */
            name?: string | null;
            /** Password */
            password?: string | null;
        };
        /** AcceptanceInput */
        AcceptanceInput: {
            kind: components["schemas"]["AcceptanceKind"];
            /** Message Id */
            message_id?: string | null;
            /**
             * Reason
             * @default
             */
            reason: string;
        };
        /**
         * AcceptanceKind
         * @enum {string}
         */
        AcceptanceKind: "inbound_message" | "manual_record";
        /** ActivateAgentInput */
        ActivateAgentInput: {
            /** Expected Revision */
            expected_revision: number;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
        };
        /** AgendaResource */
        AgendaResource: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Code */
            code: string;
            /** Name */
            name: string;
            /** Version */
            version: number;
            status: components["schemas"]["OfferStatus"];
            basis: components["schemas"]["OccupancyBasis"];
            mode: components["schemas"]["AllocationMode"];
            /** Capacity */
            capacity: number;
            /** Guest Capacity */
            guest_capacity: number | null;
            /** Allocations */
            allocations: components["schemas"]["ObservedAllocation"][];
            /** Segments */
            segments: components["schemas"]["SegmentResponse"][];
        };
        /** AgendaResponse */
        AgendaResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Timezone */
            timezone: string;
            /**
             * Start Date
             * Format: date
             */
            start_date: string;
            /**
             * End Date
             * Format: date
             */
            end_date: string;
            /**
             * Evaluated At
             * Format: date-time
             */
            evaluated_at: string;
            /** Resources */
            resources: components["schemas"]["AgendaResource"][];
            /** Next After Resource Id */
            next_after_resource_id: string | null;
        };
        /** AgentClosureResponse */
        AgentClosureResponse: {
            /** Running Simulations */
            running_simulations: boolean;
            /** Active Turns */
            active_turns: boolean;
            /** Uncertain Turns */
            uncertain_turns: boolean;
        };
        /** AgentResponse */
        AgentResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /** Revision */
            revision: number;
            /** Latest Version */
            latest_version: number;
            /**
             * Status
             * @enum {string}
             */
            status: "paused" | "active";
            /** Active Version Id */
            active_version_id: string | null;
            current_version: components["schemas"]["VersionResponse"];
        };
        /** AiRetentionReadinessResponse */
        AiRetentionReadinessResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Assessed At
             * Format: date-time
             */
            assessed_at: string;
            /**
             * Retention Days
             * @default 30
             * @constant
             */
            retention_days: 30;
            simulations: components["schemas"]["RetentionGroupResponse"];
            attendance: components["schemas"]["RetentionGroupResponse"];
        };
        /** AllocationHistoryResponse */
        AllocationHistoryResponse: {
            /**
             * Allocation Id
             * Format: uuid
             */
            allocation_id: string;
            /** Items */
            items: components["schemas"]["HistoryItem"][];
            /** Next After Occurred At */
            next_after_occurred_at: string | null;
            /** Next After Event Id */
            next_after_event_id: string | null;
        };
        /**
         * AllocationKind
         * @enum {string}
         */
        AllocationKind: "maintenance" | "internal" | "booking";
        /**
         * AllocationMode
         * @enum {string}
         */
        AllocationMode: "exclusive" | "shared";
        /** AllocationResponse */
        AllocationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Resource Id
             * Format: uuid
             */
            resource_id: string;
            /** Version */
            version: number;
            kind: components["schemas"]["AllocationKind"];
            persisted_status: components["schemas"]["AllocationStatus"];
            effective_status: components["schemas"]["AllocationStatus"];
            basis: components["schemas"]["OccupancyBasis"];
            mode: components["schemas"]["AllocationMode"];
            /** Timezone */
            timezone: string;
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimePeriodResponse"];
            /** Quantity */
            quantity: number;
            /** Reason */
            reason: string;
            /** Expires At */
            expires_at: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /**
             * Evaluated At
             * Format: date-time
             */
            evaluated_at: string;
        };
        /** AllocationSnapshot */
        AllocationSnapshot: {
            /** Version */
            version: number;
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimePeriodResponse"];
            /** Quantity */
            quantity: number;
            status: components["schemas"]["AllocationStatus"];
            /** Reason */
            reason: string;
        };
        /**
         * AllocationStatus
         * @enum {string}
         */
        AllocationStatus: "blocked" | "reserved" | "held" | "released" | "expired";
        /** AmendBookingInput */
        AmendBookingInput: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Reservation Request Id */
            reservation_request_id?: string | null;
            /** Currency */
            currency: string;
            /** Items */
            items: components["schemas"]["BookingItemInput"][];
            conditions?: components["schemas"]["ConditionsInput"];
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            /** Expected Version */
            expected_version: number;
            /** Expected Terms Hash */
            expected_terms_hash?: string | null;
            acceptance?: components["schemas"]["AcceptanceInput"] | null;
        };
        /**
         * AmenityFact
         * @description A named amenity with an explicit availability state.
         */
        "AmenityFact-Input": {
            /** Name */
            name: string;
            status: components["schemas"]["Availability"];
        };
        /**
         * AmenityFact
         * @description A named amenity with an explicit availability state.
         */
        "AmenityFact-Output": {
            /** Name */
            name: string;
            status: components["schemas"]["Availability"];
        };
        /** AmenityInput */
        AmenityInput: {
            /** Name */
            name: string;
            status: components["schemas"]["Availability"];
        };
        /** AssignRequestInput */
        AssignRequestInput: {
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            /** Expected Version */
            expected_version: number;
            /** Assignee Id */
            assignee_id: string | null;
        };
        /**
         * AttachmentOrigin
         * @enum {string}
         */
        AttachmentOrigin: "received" | "upload" | "commercial";
        /**
         * AttachmentStatus
         * @enum {string}
         */
        AttachmentStatus: "pending" | "downloading" | "ready" | "failed";
        /**
         * Availability
         * @description Availability state for an amenity or offer.
         * @enum {string}
         */
        Availability: "available" | "future" | "unavailable";
        /** AvailabilityResponse */
        AvailabilityResponse: {
            /**
             * Resource Id
             * Format: uuid
             */
            resource_id: string;
            /** Resource Version */
            resource_version: number;
            /** Timezone */
            timezone: string;
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimePeriodResponse"];
            /** Quantity */
            quantity: number;
            /**
             * Evaluated At
             * Format: date-time
             */
            evaluated_at: string;
            /** Eligible */
            eligible: boolean;
            /** Can Allocate */
            can_allocate: boolean;
            /** Min Free */
            min_free: number;
            /** Segments */
            segments: components["schemas"]["SegmentResponse"][];
        };
        /** Body_create_document_upload_api_v1_tenants__tenant_id__knowledge_documents_upload_post */
        Body_create_document_upload_api_v1_tenants__tenant_id__knowledge_documents_upload_post: {
            /** File */
            file: string;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Title */
            title: string;
            /** Category */
            category?: string | null;
            /** Language */
            language?: string | null;
            /**
             * Metadata
             * @default {}
             */
            metadata: string;
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Property Id */
            property_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
        };
        /** Body_create_document_version_upload_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_upload_post */
        Body_create_document_version_upload_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_upload_post: {
            /** File */
            file: string;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Version */
            expected_version: number;
            /** Category */
            category?: string | null;
            /** Language */
            language?: string | null;
            /**
             * Metadata
             * @default {}
             */
            metadata: string;
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Property Id */
            property_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
        };
        /** Body_upload_attachment_api_v1_tenants__tenant_id__conversations__conversation_id__messages_attachment_post */
        Body_upload_attachment_api_v1_tenants__tenant_id__conversations__conversation_id__messages_attachment_post: {
            /** File */
            file: string;
            /**
             * Body
             * @default
             */
            body: string;
            /**
             * Client Message Key
             * Format: uuid
             */
            client_message_key: string;
            /** Expected Control Version */
            expected_control_version: number;
        };
        /** Body_upload_file_api_v1_tenants__tenant_id__files_post */
        Body_upload_file_api_v1_tenants__tenant_id__files_post: {
            /** File */
            file: string;
            purpose: components["schemas"]["FilePurpose"];
        };
        /** BookingData */
        BookingData: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Reservation Request Id */
            reservation_request_id?: string | null;
            /** Currency */
            currency: string;
            /** Items */
            items: components["schemas"]["BookingItemInput"][];
            conditions?: components["schemas"]["ConditionsInput"];
        };
        /** BookingItemInput */
        BookingItemInput: {
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Period */
            period?: (components["schemas"]["StayInput"] | components["schemas"]["TimeSlotInput"]) | null;
            /** Quantity */
            quantity: number;
            /** Party Size */
            party_size?: number | null;
            /** Parts */
            parts: components["schemas"]["PricePartInput"][];
        };
        /** BookingItemResponse */
        BookingItemResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Booking Revision */
            booking_revision: number;
            /** Line Number */
            line_number: number;
            /** Resource Id */
            resource_id: string | null;
            /** Service Id */
            service_id: string | null;
            /** Allocation Resource Id */
            allocation_resource_id: string | null;
            /** Description */
            description: string;
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimePeriodResponse"] | null;
            /** Quantity */
            quantity: number;
            /** Party Size */
            party_size: number | null;
            /** Currency */
            currency: string;
            /** Unit Amount Minor */
            unit_amount_minor: number | null;
            /**
             * Discount Minor
             * @default 0
             */
            discount_minor: number;
            /** Billing Units */
            billing_units: number;
            /** Total Minor */
            total_minor: number;
            /** Parts */
            parts: components["schemas"]["PricePartInput"][];
            status: components["schemas"]["ItemStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /** BookingPage */
        BookingPage: {
            /** Items */
            items: components["schemas"]["BookingResponse"][];
            /** Next After Id */
            next_after_id: string | null;
        };
        /** BookingResponse */
        BookingResponse: {
            /** Communications Url */
            communications_url: string;
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Reference */
            reference: string;
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id: string | null;
            /** Reservation Request Id */
            reservation_request_id: string | null;
            /** Version */
            version: number;
            /** Content Revision */
            content_revision: number;
            /** Currency */
            currency: string;
            /** Total Minor */
            total_minor: number;
            status: components["schemas"]["BookingStatus"];
            /** Items */
            items: components["schemas"]["BookingItemResponse"][];
            terms: components["schemas"]["TermsResponse"];
            acceptance: components["schemas"]["AcceptanceInput"] | null;
            /**
             * Created By Membership Id
             * Format: uuid
             */
            created_by_membership_id: string;
            /** Confirmed By Membership Id */
            confirmed_by_membership_id: string | null;
            /** Confirmed At */
            confirmed_at: string | null;
            /** Cancelled At */
            cancelled_at: string | null;
            /** Cancel Reason */
            cancel_reason: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * BookingStatus
         * @enum {string}
         */
        BookingStatus: "pending" | "confirmed" | "cancelled";
        /** BrandingInput */
        BrandingInput: {
            /** Expected Version */
            expected_version: number;
            /** Palette Code */
            palette_code?: ("forest" | "ocean" | "neutral") | null;
            /** Primary Color */
            primary_color?: string | null;
            /** Accent Color */
            accent_color?: string | null;
            /** Surface Color */
            surface_color?: string | null;
            /** Logo File Id */
            logo_file_id?: string | null;
        };
        /** BrandingResponse */
        BrandingResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /** Palette Code */
            palette_code: ("forest" | "ocean" | "neutral") | null;
            /** Primary Color */
            primary_color: string;
            /** Accent Color */
            accent_color: string;
            /** Surface Color */
            surface_color: string;
            /** Logo File Id */
            logo_file_id: string | null;
            /** Version */
            version: number;
        };
        /** CampaignCleanupResponse */
        CampaignCleanupResponse: {
            /**
             * Cleanup Job Id
             * Format: uuid
             */
            cleanup_job_id: string;
            /**
             * Vector Index Id
             * Format: uuid
             */
            vector_index_id: string;
            /**
             * Scope Kind
             * @enum {string}
             */
            scope_kind: "index" | "version_on_index";
            /** Document Version Id */
            document_version_id: string | null;
            status: components["schemas"]["IndexCleanupStatus"];
            raw_status: components["schemas"]["IndexCleanupStatus"];
            current_event_status: components["schemas"]["EventStatus"] | null;
            /** Attempt Generation */
            attempt_generation: number;
            /** Next Batch Ordinal */
            next_batch_ordinal: number;
            /** Last Vector Record Id */
            last_vector_record_id: string | null;
            /** Error Code */
            error_code: string | null;
        };
        /** CancelBookingInput */
        CancelBookingInput: {
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            /** Expected Version */
            expected_version: number;
            /** Reason */
            reason: string;
        };
        /** CatalogPolicyResponse */
        CatalogPolicyResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            /** Resource Type Id */
            resource_type_id: string | null;
            /** Resource Id */
            resource_id: string | null;
            /** Service Id */
            service_id: string | null;
            /** Code */
            code: string;
            /** Content */
            content: string;
            status: components["schemas"]["pousada__modules__catalog__domain__pricing__PublicationStatus"];
            /** Valid From */
            valid_from: string | null;
            /** Valid Until */
            valid_until: string | null;
        };
        /**
         * CatalogSupportKind
         * @enum {string}
         */
        CatalogSupportKind: "resource_type" | "resource" | "service";
        /** ChannelCapabilitiesResponse */
        ChannelCapabilitiesResponse: {
            /** Receiving Verified */
            receiving_verified: boolean;
            /** Sending Verified */
            sending_verified: boolean;
            /**
             * App Coexistence
             * @default unverified
             * @constant
             */
            app_coexistence: "unverified";
            /**
             * History Import
             * @default unverified
             * @constant
             */
            history_import: "unverified";
            /**
             * Number Migration
             * @default unverified
             * @constant
             */
            number_migration: "unverified";
        };
        /** ChannelConnectionResponse */
        ChannelConnectionResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Provider
             * @constant
             */
            provider: "twilio";
            /**
             * Environment
             * @enum {string}
             */
            environment: "development" | "test" | "production";
            status: components["schemas"]["ChannelStatus"];
            /** Inbound Verified At */
            inbound_verified_at: string | null;
            /** Outbound Verified At */
            outbound_verified_at: string | null;
            /** Last Checked At */
            last_checked_at: string | null;
            /** Webhook Url */
            webhook_url: string | null;
            capabilities: components["schemas"]["ChannelCapabilitiesResponse"];
        };
        /** ChannelResponse */
        ChannelResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /** Property Id */
            property_id: string | null;
            /**
             * Kind
             * @default whatsapp
             * @constant
             */
            kind: "whatsapp";
            /** Display Name */
            display_name: string;
            /** Address */
            address: string;
            status: components["schemas"]["ChannelStatus"];
            connection: components["schemas"]["ChannelConnectionResponse"] | null;
        };
        /**
         * ChannelStatus
         * @enum {string}
         */
        ChannelStatus: "not_configured" | "awaiting_authorization" | "connected" | "failed" | "disconnected";
        /** ChunkLocatorResponse */
        ChunkLocatorResponse: {
            /** Char Start */
            char_start: number;
            /** Char End */
            char_end: number;
            /** Page Start */
            page_start: number | null;
            /** Page End */
            page_end: number | null;
            /** Section Path */
            section_path: string[];
        };
        /**
         * CleanupJobStatus
         * @enum {string}
         */
        CleanupJobStatus: "queued" | "processing" | "succeeded" | "failed";
        /** CloseRequestInput */
        CloseRequestInput: {
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            /** Expected Version */
            expected_version: number;
            /** Reason */
            reason: string;
        };
        /** ClosureReadinessResponse */
        ClosureReadinessResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Assessed At
             * Format: date-time
             */
            assessed_at: string;
            reservations: components["schemas"]["ReservationClosureResponse"];
            messages: components["schemas"]["MessageClosureResponse"];
            agents: components["schemas"]["AgentClosureResponse"];
        };
        /** ClosureResponse */
        ClosureResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Confirmed By User Id
             * Format: uuid
             */
            confirmed_by_user_id: string;
            /**
             * Confirmed By Membership Id
             * Format: uuid
             */
            confirmed_by_membership_id: string;
            /**
             * Confirmed At
             * Format: date-time
             */
            confirmed_at: string;
            /**
             * Grace Until
             * Format: date-time
             */
            grace_until: string;
            /** Withdrawn At */
            withdrawn_at: string | null;
            /** Withdrawn By Membership Id */
            withdrawn_by_membership_id: string | null;
            status: components["schemas"]["TenantClosureStatus"];
        };
        /** CommercialMediaListResponse */
        CommercialMediaListResponse: {
            /** Items */
            items: components["schemas"]["CommercialMediaResponse"][];
            /** Next Offset */
            next_offset: number | null;
        };
        /** CommercialMediaResponse */
        CommercialMediaResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * File Id
             * Format: uuid
             */
            file_id: string;
            /** Resource Type Id */
            resource_type_id: string | null;
            /** Resource Id */
            resource_id: string | null;
            /** Service Id */
            service_id: string | null;
            /** Caption */
            caption: string;
            /** Is Illustrative */
            is_illustrative: boolean;
            status: components["schemas"]["pousada__modules__catalog__domain__pricing__PublicationStatus"];
            /** Valid From */
            valid_from: string | null;
            /** Valid Until */
            valid_until: string | null;
            /** Version */
            version: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * CommunicationKind
         * @enum {string}
         */
        CommunicationKind: "request_received" | "booking_confirmed" | "booking_changed" | "booking_cancelled";
        /** CommunicationPage */
        CommunicationPage: {
            /** Items */
            items: components["schemas"]["CommunicationStatus"][];
            /** Next After Id */
            next_after_id: string | null;
        };
        /** CommunicationPreparationAccepted */
        CommunicationPreparationAccepted: {
            /**
             * Communication Id
             * Format: uuid
             */
            communication_id: string;
            /**
             * Accepted Event Id
             * Format: uuid
             */
            accepted_event_id: string;
            /** Replayed */
            replayed: boolean;
            current_status: components["schemas"]["CommunicationStatus"];
        };
        /**
         * CommunicationState
         * @enum {string}
         */
        CommunicationState: "pending" | "manual_action" | "queued";
        /** CommunicationStatus */
        CommunicationStatus: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Reservation Request Id */
            reservation_request_id: string | null;
            /** Booking Id */
            booking_id: string | null;
            /** Business Version */
            business_version: number;
            kind: components["schemas"]["CommunicationKind"];
            /** Conversation Id */
            conversation_id: string | null;
            /**
             * Original Actor Membership Id
             * Format: uuid
             */
            original_actor_membership_id: string;
            /**
             * Preparation Actor Membership Id
             * Format: uuid
             */
            preparation_actor_membership_id: string;
            /** Rendered Body */
            rendered_body: string;
            preparation_status: components["schemas"]["CommunicationState"];
            /** Safe Error Code */
            safe_error_code: string | null;
            /**
             * Current Event Id
             * Format: uuid
             */
            current_event_id: string;
            /** Event Sequence */
            event_sequence: number;
            /** Effective Preparation Status */
            effective_preparation_status: string;
            /** Message Id */
            message_id: string | null;
            delivery_status: components["schemas"]["MessageStatus"] | null;
            /** Delivery Error Code */
            delivery_error_code: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /**
             * As Of
             * Format: date-time
             */
            as_of: string;
        };
        /** ConditionsInput */
        ConditionsInput: {
            /**
             * Human Reviewed
             * @default false
             */
            human_reviewed: boolean;
            /**
             * Participant Reviewed
             * @default false
             */
            participant_reviewed: boolean;
            /** @default unknown */
            payment_requirement: components["schemas"]["PaymentRequirement"];
            /**
             * Review Reason
             * @default
             */
            review_reason: string;
            /**
             * Policy Reviews
             * @default []
             */
            policy_reviews: components["schemas"]["PolicyReviewInput"][];
        };
        /** ConfigurationData */
        ConfigurationData: {
            /** Assistant Name */
            assistant_name: string;
            /** Presentation */
            presentation: string;
            /** Language */
            language: string;
            /** Tone */
            tone: string;
            /**
             * Instructions
             * @default
             */
            instructions: string;
            /**
             * Allowed Topics
             * @default []
             */
            allowed_topics: string[];
            /**
             * Prohibitions
             * @default []
             */
            prohibitions: string[];
            /**
             * Handoff Rules
             * @default []
             */
            handoff_rules: string[];
            /** Model Profile Code */
            model_profile_code?: string | null;
            /**
             * Timeout Seconds
             * @default 20
             */
            timeout_seconds: number;
            /**
             * Max Context Chars
             * @default 16000
             */
            max_context_chars: number;
            /**
             * Max Output Tokens
             * @default 1024
             */
            max_output_tokens: number;
        };
        /** ConfigureConnectionInput */
        ConfigureConnectionInput: {
            /** Provider Account Id */
            provider_account_id: string;
            /** Secret Ref */
            secret_ref: string;
            /**
             * Expected Connection Id
             * Format: uuid
             */
            expected_connection_id: string;
        };
        /** ConfirmBookingInput */
        ConfirmBookingInput: {
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            /** Expected Version */
            expected_version: number;
            /** Expected Terms Hash */
            expected_terms_hash: string;
            acceptance: components["schemas"]["AcceptanceInput"];
            conditions: components["schemas"]["ConditionsInput"];
        };
        /** ConfirmClosureInput */
        ConfirmClosureInput: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Password
             * Format: password
             */
            password: string;
            /** Human Reviewed */
            human_reviewed: boolean;
        };
        /** ConfirmExportInput */
        ConfirmExportInput: {
            /**
             * Password
             * Format: password
             */
            password: string;
            /**
             * Purpose
             * @enum {string}
             */
            purpose: "request_confirmation" | "download_confirmation";
            /** Job Id */
            job_id?: string | null;
        };
        /** ConfirmInput */
        ConfirmInput: {
            /** Token */
            token: string;
            /**
             * Password
             * Format: password
             */
            password: string;
        };
        /** ContactIdentityResponse */
        ContactIdentityResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /**
             * Channel Id
             * Format: uuid
             */
            channel_id: string;
            /** External Contact Id */
            external_contact_id: string;
            /**
             * Verified At
             * Format: date-time
             */
            verified_at: string;
            verification_method: components["schemas"]["IdentityVerificationMethod"];
        };
        /** ContactResponse */
        ContactResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /** Display Name */
            display_name: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /**
             * Identities
             * @default []
             */
            identities: components["schemas"]["ContactIdentityResponse"][];
        };
        /** ControlVersionInput */
        ControlVersionInput: {
            /** Expected Control Version */
            expected_control_version: number;
        };
        /** ConversationDetailResponse */
        ConversationDetailResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Contact Identity Id
             * Format: uuid
             */
            contact_identity_id: string;
            /**
             * Channel Id
             * Format: uuid
             */
            channel_id: string;
            mode: components["schemas"]["ConversationMode"];
            status: components["schemas"]["ConversationStatus"];
            /** Control Version */
            control_version: number;
            /** Next Sequence */
            next_sequence: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Assigned Membership Id */
            assigned_membership_id: string | null;
            /** Assigned Membership Active */
            assigned_membership_active?: boolean | null;
            /** Last Message At */
            last_message_at: string | null;
            /** Closed At */
            closed_at: string | null;
            active_handoff?: components["schemas"]["HandoffResponse"] | null;
        };
        /** ConversationEventResponse */
        ConversationEventResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            type: components["schemas"]["ConversationEventType"];
            /** Control Version */
            control_version: number;
            /**
             * Occurred At
             * Format: date-time
             */
            occurred_at: string;
            /** Actor Membership Id */
            actor_membership_id: string | null;
            previous_mode: components["schemas"]["ConversationMode"] | null;
            new_mode: components["schemas"]["ConversationMode"] | null;
            /** Reason Code */
            reason_code: string | null;
            /** Target Membership Id */
            target_membership_id: string | null;
        };
        /**
         * ConversationEventType
         * @enum {string}
         */
        ConversationEventType: "started" | "assumed" | "released" | "transferred" | "handoff" | "closed" | "reopened";
        /**
         * ConversationMode
         * @enum {string}
         */
        ConversationMode: "ai" | "waiting_human" | "human";
        /** ConversationPolicyInput */
        ConversationPolicyInput: {
            /** Expected Version */
            expected_version: number;
            reopen_mode: components["schemas"]["ReopenMode"];
        };
        /** ConversationPolicyResponse */
        ConversationPolicyResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            reopen_mode: components["schemas"]["ReopenMode"];
            /** Version */
            version: number;
            /** Updated By Membership Id */
            updated_by_membership_id: string | null;
            /** Updated At */
            updated_at: string | null;
        };
        /** ConversationResponse */
        ConversationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Contact Identity Id
             * Format: uuid
             */
            contact_identity_id: string;
            /**
             * Channel Id
             * Format: uuid
             */
            channel_id: string;
            mode: components["schemas"]["ConversationMode"];
            status: components["schemas"]["ConversationStatus"];
            /** Control Version */
            control_version: number;
            /** Next Sequence */
            next_sequence: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Assigned Membership Id */
            assigned_membership_id: string | null;
            /** Assigned Membership Active */
            assigned_membership_active?: boolean | null;
            /** Last Message At */
            last_message_at: string | null;
            /** Closed At */
            closed_at: string | null;
        };
        /** ConversationRetentionReadinessResponse */
        ConversationRetentionReadinessResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Assessed At
             * Format: date-time
             */
            assessed_at: string;
            /**
             * Retention Days
             * @default 180
             * @constant
             */
            retention_days: 180;
            /** Conversations Recorded */
            conversations_recorded: boolean;
            /**
             * Activity Due
             * @description Idade dos fatos observados; não autoriza descarte.
             */
            activity_due: boolean;
            /** Activity Time Unknown */
            activity_time_unknown: boolean;
            /** Pending Messages */
            pending_messages: boolean;
            /** Uncertain Messages */
            uncertain_messages: boolean;
            /** Accepted Messages */
            accepted_messages: boolean;
            /**
             * Source Material Recorded
             * @description Registro de mensagem ou referência; não verifica bytes de arquivo.
             */
            source_material_recorded: boolean;
            /** Reservation Context Recorded */
            reservation_context_recorded: boolean;
            /** Reservation Completion Unknown */
            reservation_completion_unknown: boolean;
        };
        /**
         * ConversationStatus
         * @enum {string}
         */
        ConversationStatus: "open" | "closed";
        /** CreateBlockInput */
        CreateBlockInput: {
            /**
             * Resource Id
             * Format: uuid
             */
            resource_id: string;
            /**
             * Kind
             * @enum {string}
             */
            kind: "maintenance" | "internal";
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimeSlotInput"];
            /** Quantity */
            quantity: number;
            /** Reason */
            reason: string;
            /** Expires At */
            expires_at?: string | null;
        };
        /** CreateBookingInput */
        CreateBookingInput: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Reservation Request Id */
            reservation_request_id?: string | null;
            /** Currency */
            currency: string;
            /** Items */
            items: components["schemas"]["BookingItemInput"][];
            conditions?: components["schemas"]["ConditionsInput"];
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
        };
        /** CreateChannelInput */
        CreateChannelInput: {
            /** Display Name */
            display_name: string;
            /** Address */
            address: string;
            /** Property Id */
            property_id?: string | null;
            /** Provider Account Id */
            provider_account_id: string;
            /** Secret Ref */
            secret_ref: string;
        };
        /** CreateCommercialMediaInput */
        CreateCommercialMediaInput: {
            /**
             * File Id
             * Format: uuid
             */
            file_id: string;
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /**
             * Caption
             * @default
             */
            caption: string;
            /** Is Illustrative */
            is_illustrative: boolean;
            /** @default draft */
            status: components["schemas"]["PublicationStatus-Input"];
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
        };
        /** CreateDocumentTextCommand */
        CreateDocumentTextCommand: {
            /** Category */
            category?: string | null;
            /** Language */
            language?: string | null;
            /** Metadata */
            metadata?: {
                [key: string]: string | number | boolean;
            };
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Property Id */
            property_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Title */
            title: string;
            /** Source Text */
            source_text: string;
        };
        /** CreateDocumentVersionTextCommand */
        CreateDocumentVersionTextCommand: {
            /** Category */
            category?: string | null;
            /** Language */
            language?: string | null;
            /** Metadata */
            metadata?: {
                [key: string]: string | number | boolean;
            };
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Property Id */
            property_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Version */
            expected_version: number;
            /** Source Text */
            source_text: string;
        };
        /** CreatePolicyInput */
        CreatePolicyInput: {
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Code */
            code: string;
            /** Content */
            content: string;
            /** @default draft */
            status: components["schemas"]["PublicationStatus-Input"];
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
        };
        /** CreateRateInput */
        CreateRateInput: {
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            price_unit: components["schemas"]["PriceUnit"];
            /** Amount Minor */
            amount_minor: number;
            /** Currency */
            currency: string;
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** @default draft */
            status: components["schemas"]["PublicationStatus-Input"];
        };
        /** CreateRequestInput */
        CreateRequestInput: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Party Size */
            party_size?: number | null;
            /** Requested Dates */
            requested_dates?: {
                [key: string]: string;
            };
            /** Preferences */
            preferences?: {
                [key: string]: string;
            };
            /**
             * Missing Fields
             * @default []
             */
            missing_fields: string[];
            /** Assignee Id */
            assignee_id?: string | null;
            /**
             * Notes
             * @default
             */
            notes: string;
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
        };
        /** CreateResourceInput */
        CreateResourceInput: {
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Code */
            code: string;
            /** Name */
            name: string;
            /**
             * Description
             * @default
             */
            description: string;
            /** Amenities */
            amenities?: components["schemas"]["AmenityFact-Input"][];
            occupancy_basis: components["schemas"]["OccupancyBasis"];
            allocation_mode: components["schemas"]["AllocationMode"];
            /** Capacity */
            capacity: number;
            /** Guest Capacity */
            guest_capacity?: number | null;
            /** @default future */
            status: components["schemas"]["OfferStatus"];
        };
        /** CreateResourceTypeInput */
        CreateResourceTypeInput: {
            /** Name */
            name: string;
            kind: components["schemas"]["ResourceKind"];
            /**
             * Description
             * @default
             */
            description: string;
            /** Amenities */
            amenities?: components["schemas"]["AmenityFact-Input"][];
            pricing_mode: components["schemas"]["PricingMode"];
            /** @default future */
            status: components["schemas"]["OfferStatus"];
        };
        /** CreateServiceInput */
        CreateServiceInput: {
            /** Name */
            name: string;
            kind: components["schemas"]["ServiceKind"];
            /**
             * Description
             * @default
             */
            description: string;
            /** Requires Human */
            requires_human: boolean;
            /** Requires Schedule */
            requires_schedule: boolean;
            /** Requires Advance Payment */
            requires_advance_payment: boolean;
            /** Inventory Resource Id */
            inventory_resource_id?: string | null;
            pricing_mode: components["schemas"]["PricingMode"];
            /** @default future */
            status: components["schemas"]["OfferStatus"];
        };
        /** DataRequestInput */
        DataRequestInput: {
            kind: components["schemas"]["DataRequestKind"];
        };
        /**
         * DataRequestKind
         * @enum {string}
         */
        DataRequestKind: "export" | "closure";
        /** DataRequestListResponse */
        DataRequestListResponse: {
            /** Items */
            items: components["schemas"]["DataRequestResponse"][];
        };
        /** DataRequestResponse */
        DataRequestResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            kind: components["schemas"]["DataRequestKind"];
            /**
             * Requested By Membership Id
             * Format: uuid
             */
            requested_by_membership_id: string;
            status: components["schemas"]["DataRequestStatus"];
            /**
             * Blocking Decision
             * @default D-06/DP-015
             * @constant
             */
            blocking_decision: "D-06/DP-015";
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
        };
        /**
         * DataRequestStatus
         * @enum {string}
         */
        DataRequestStatus: "awaiting_policy";
        /** DisconnectChannelInput */
        DisconnectChannelInput: {
            /**
             * Expected Connection Id
             * Format: uuid
             */
            expected_connection_id: string;
        };
        /** DocumentChunkLocatorResponse */
        DocumentChunkLocatorResponse: {
            /** Char Start */
            char_start: number;
            /** Char End */
            char_end: number;
            /** Page Start */
            page_start: number | null;
            /** Page End */
            page_end: number | null;
            /** Section Path */
            section_path: string[];
        };
        /** DocumentChunkPageResponse */
        DocumentChunkPageResponse: {
            /** Items */
            items: components["schemas"]["DocumentChunkResponse"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /** Next Offset */
            next_offset: number | null;
        };
        /** DocumentChunkResponse */
        DocumentChunkResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Ordinal */
            ordinal: number;
            /** Text */
            text: string;
            /** Content Hash */
            content_hash: string;
            /** Token Count */
            token_count: number | null;
            locator: components["schemas"]["DocumentChunkLocatorResponse"];
        };
        /** DocumentCleanupResponse */
        DocumentCleanupResponse: {
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            status: components["schemas"]["DocumentStatus"];
            /** Publication Revision */
            publication_revision: number;
            operation: components["schemas"]["PublicationOperationResponse"];
        };
        /** DocumentFileResponse */
        DocumentFileResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Original Name */
            original_name: string;
            /** Mime Type */
            mime_type: string;
            /** Size Bytes */
            size_bytes: number;
            /** Checksum */
            checksum: string;
        };
        /** DocumentJobResponse */
        DocumentJobResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            kind: components["schemas"]["IndexingJobKind"];
            /**
             * Vector Index Id
             * Format: uuid
             */
            vector_index_id: string;
            /** Generation */
            generation: number;
            status: components["schemas"]["IndexingJobStatus"];
            /** Error Code */
            error_code: string | null;
            /** Expected Chunk Count */
            expected_chunk_count: number | null;
            /** Indexed Chunk Count */
            indexed_chunk_count: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Started At */
            started_at: string | null;
            /** Finished At */
            finished_at: string | null;
        };
        /** DocumentJobSummaryResponse */
        DocumentJobSummaryResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Document Version Id
             * Format: uuid
             */
            document_version_id: string;
            kind: components["schemas"]["IndexingJobKind"];
            /**
             * Vector Index Id
             * Format: uuid
             */
            vector_index_id: string;
            /** Generation */
            generation: number;
            status: components["schemas"]["IndexingJobStatus"];
            /** Error Code */
            error_code: string | null;
        };
        /** DocumentOperationsResponse */
        DocumentOperationsResponse: {
            /** Operations */
            operations: components["schemas"]["PublicationOperationResponse"][];
            /** Next Cursor */
            next_cursor: string | null;
        };
        /** DocumentProfileResponse */
        DocumentProfileResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Code */
            code: string;
            provider: components["schemas"]["EmbeddingProviderKind"];
            /** Model Name */
            model_name: string;
            /** Model Revision */
            model_revision: string;
            /** Dimensions */
            dimensions: number;
        };
        /** DocumentScopeResponse */
        DocumentScopeResponse: {
            /** Property Id */
            property_id: string | null;
            /** Resource Id */
            resource_id: string | null;
            /** Service Id */
            service_id: string | null;
        };
        /**
         * DocumentSourceType
         * @enum {string}
         */
        DocumentSourceType: "upload" | "manual_text";
        /**
         * DocumentStatus
         * @enum {string}
         */
        DocumentStatus: "active" | "archived" | "deleted";
        /** DocumentSummaryPageResponse */
        DocumentSummaryPageResponse: {
            /** Items */
            items: components["schemas"]["DocumentSummaryResponse"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /** Next Offset */
            next_offset: number | null;
        };
        /** DocumentSummaryResponse */
        DocumentSummaryResponse: {
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /** Version */
            version: number;
            /** Title */
            title: string;
            source_type: components["schemas"]["DocumentSourceType"];
            /** Category */
            category: string | null;
            /** Language */
            language: string | null;
            scope: components["schemas"]["DocumentScopeResponse"];
            processing_status: components["schemas"]["ProcessingStatus"];
            publication_status: components["schemas"]["pousada__modules__knowledge__domain__values__PublicationStatus"];
            /**
             * Document Created At
             * Format: date-time
             */
            document_created_at: string;
            /**
             * Version Created At
             * Format: date-time
             */
            version_created_at: string;
            /** Error Code */
            error_code: string | null;
            source_job: components["schemas"]["DocumentJobSummaryResponse"] | null;
            /** Active Index Id */
            active_index_id: string | null;
            active_index_job: components["schemas"]["DocumentJobSummaryResponse"] | null;
            /** Active Index Ready */
            active_index_ready: boolean;
        };
        /** DocumentVersionPageResponse */
        DocumentVersionPageResponse: {
            /** Items */
            items: components["schemas"]["DocumentVersionResponse"][];
            /** Limit */
            limit: number;
            /** Offset */
            offset: number;
            /** Next Offset */
            next_offset: number | null;
        };
        /** DocumentVersionResponse */
        DocumentVersionResponse: {
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            document_status: components["schemas"]["DocumentStatus"];
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /** Version */
            version: number;
            source_type: components["schemas"]["DocumentSourceType"];
            /** Title */
            title: string;
            /** Category */
            category: string | null;
            /** Language */
            language: string | null;
            /** Metadata */
            metadata: {
                [key: string]: components["schemas"]["MetadataScalar"];
            };
            scope: components["schemas"]["DocumentScopeResponse"];
            /** Content Hash */
            content_hash: string;
            processing_status: components["schemas"]["ProcessingStatus"];
            source_status: components["schemas"]["IndexingJobStatus"];
            source_processing_status: components["schemas"]["ProcessingStatus"];
            /** Source Error Code */
            source_error_code: string | null;
            /** Active Index Id */
            active_index_id: string | null;
            active_index_job: components["schemas"]["DocumentJobResponse"] | null;
            active_index_profile: components["schemas"]["DocumentProfileResponse"] | null;
            active_index_processing_status: components["schemas"]["ProcessingStatus"] | null;
            /** Active Index Error Code */
            active_index_error_code: string | null;
            /** Active Index Ready */
            active_index_ready: boolean;
            publication_status: components["schemas"]["pousada__modules__knowledge__domain__values__PublicationStatus"];
            profile: components["schemas"]["DocumentProfileResponse"];
            job: components["schemas"]["DocumentJobResponse"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Error Code */
            error_code: string | null;
            /** Error Guidance */
            error_guidance: string | null;
            file: components["schemas"]["DocumentFileResponse"] | null;
        };
        /** EmailInput */
        EmailInput: {
            /**
             * Email
             * Format: email
             */
            email: string;
        };
        /**
         * EmbeddingProviderKind
         * @enum {string}
         */
        EmbeddingProviderKind: "openai" | "huggingface";
        /**
         * EventStatus
         * @enum {string}
         */
        EventStatus: "pending" | "processing" | "processed" | "failed" | "uncertain" | "cancelled";
        /** ExportConfirmationResponse */
        ExportConfirmationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Token */
            token: string;
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
        };
        /** ExportDownloadAccessInput */
        ExportDownloadAccessInput: {
            /**
             * Confirmation Id
             * Format: uuid
             */
            confirmation_id: string;
            /**
             * Confirmation Token
             * Format: password
             */
            confirmation_token: string;
        };
        /** ExportDownloadAccessResponse */
        ExportDownloadAccessResponse: {
            /**
             * Ticket Id
             * Format: uuid
             */
            ticket_id: string;
            /** Token */
            token: string;
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
            /** Download Path */
            download_path: string;
        };
        /** ExportJobResponse */
        ExportJobResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            status: components["schemas"]["ExportStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Deadline At
             * Format: date-time
             */
            deadline_at: string;
            /** Ready At */
            ready_at: string | null;
            /** Expires At */
            expires_at: string | null;
            /** Failure Code */
            failure_code: string | null;
            /** Overdue */
            overdue: boolean;
        };
        /**
         * ExportStatus
         * @enum {string}
         */
        ExportStatus: "queued" | "building" | "ready" | "failed" | "cancelled" | "expired";
        /** FileMetadataResponse */
        FileMetadataResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /** Original Name */
            original_name: string;
            /** Mime Type */
            mime_type: string;
            /** Size Bytes */
            size_bytes: number;
            /** Checksum */
            checksum: string;
            purpose: components["schemas"]["FilePurpose"];
            status: components["schemas"]["FileStatus"];
            /** Uploaded By Membership Id */
            uploaded_by_membership_id: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
        };
        /**
         * FilePurpose
         * @enum {string}
         */
        FilePurpose: "knowledge" | "commercial_media" | "message_attachment" | "brand_logo";
        /**
         * FileStatus
         * @enum {string}
         */
        FileStatus: "ready" | "deleted";
        /** GrantSupportInput */
        GrantSupportInput: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Operator User Id
             * Format: uuid
             */
            operator_user_id: string;
            scope: components["schemas"]["SupportScope"];
            /** Duration Minutes */
            duration_minutes: number;
        };
        /** HTTPValidationError */
        HTTPValidationError: {
            /** Detail */
            detail?: components["schemas"]["ValidationError"][];
        };
        /** HandoffInput */
        HandoffInput: {
            /** Expected Control Version */
            expected_control_version: number;
            /** Reason Code */
            reason_code: string;
            /** Summary */
            summary: string;
            /** Target Membership Id */
            target_membership_id?: string | null;
        };
        /** HandoffResponse */
        HandoffResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            /** Reason Code */
            reason_code: string;
            /** Summary */
            summary: string;
            status: components["schemas"]["HandoffStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Assigned Membership Id */
            assigned_membership_id: string | null;
            /** Latest Message At */
            latest_message_at: string | null;
            /** Resolved By Membership Id */
            resolved_by_membership_id: string | null;
            /** Resolved At */
            resolved_at: string | null;
        };
        /**
         * HandoffStatus
         * @enum {string}
         */
        HandoffStatus: "pending" | "acknowledged" | "resolved" | "cancelled";
        /** HistoryInput */
        HistoryInput: {
            /**
             * Role
             * @enum {string}
             */
            role: "user" | "assistant";
            /** Content */
            content: string;
        };
        /** HistoryItem */
        HistoryItem: {
            /**
             * Event Id
             * Format: uuid
             */
            event_id: string;
            /**
             * Occurred At
             * Format: date-time
             */
            occurred_at: string;
            /** Actor User Id */
            actor_user_id: string | null;
            /**
             * Origin
             * @enum {string}
             */
            origin: "human" | "system";
            /** Action */
            action: string;
            before: components["schemas"]["AllocationSnapshot"] | null;
            after: components["schemas"]["AllocationSnapshot"];
        };
        /**
         * IdentityVerificationMethod
         * @enum {string}
         */
        IdentityVerificationMethod: "authenticated_webhook";
        /** IndexCleanupPageResponse */
        IndexCleanupPageResponse: {
            /** Cleanups */
            cleanups: components["schemas"]["IndexCleanupResponse"][];
            /** Next Cursor */
            next_cursor: string | null;
        };
        /** IndexCleanupResponse */
        IndexCleanupResponse: {
            /**
             * Cleanup Job Id
             * Format: uuid
             */
            cleanup_job_id: string;
            /**
             * Vector Index Id
             * Format: uuid
             */
            vector_index_id: string;
            /**
             * Scope Kind
             * @enum {string}
             */
            scope_kind: "index" | "version_on_index";
            /** Document Version Id */
            document_version_id: string | null;
            status: components["schemas"]["IndexCleanupStatus"];
            raw_status: components["schemas"]["IndexCleanupStatus"];
            current_event_status: components["schemas"]["EventStatus"] | null;
            /** Attempt Generation */
            attempt_generation: number;
            /** Next Batch Ordinal */
            next_batch_ordinal: number;
            /** Last Vector Record Id */
            last_vector_record_id: string | null;
            /** Error Code */
            error_code: string | null;
        };
        /** IndexCleanupRetryResponse */
        IndexCleanupRetryResponse: {
            cleanup: components["schemas"]["IndexCleanupResponse"];
            /** Accepted Attempt Generation */
            accepted_attempt_generation: number;
        };
        /**
         * IndexCleanupStatus
         * @enum {string}
         */
        IndexCleanupStatus: "queued" | "processing" | "succeeded" | "failed";
        /**
         * IndexingJobKind
         * @enum {string}
         */
        IndexingJobKind: "source" | "reindex";
        /**
         * IndexingJobStatus
         * @enum {string}
         */
        IndexingJobStatus: "queued" | "extracting" | "chunking" | "embedding" | "indexing" | "verifying" | "ready" | "failed" | "cancelled";
        /** InvitationResponse */
        InvitationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Email
             * Format: email
             */
            email: string;
            role: components["schemas"]["MembershipRole"];
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
            /** Accepted At */
            accepted_at: string | null;
            /** Revoked At */
            revoked_at: string | null;
        };
        /** InviteInput */
        InviteInput: {
            /**
             * Email
             * Format: email
             */
            email: string;
            role: components["schemas"]["MembershipRole"];
        };
        /** ItemHistoryResponse */
        ItemHistoryResponse: {
            /** Items */
            items: components["schemas"]["BookingItemResponse"][];
            /** Next After Revision */
            next_after_revision: number | null;
            /** Next After Line Number */
            next_after_line_number: number | null;
        };
        /**
         * ItemStatus
         * @enum {string}
         */
        ItemStatus: "active" | "superseded" | "cancelled";
        JsonValue: JsonValue;
        /** KnowledgeRetentionReadinessResponse */
        KnowledgeRetentionReadinessResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Assessed At
             * Format: date-time
             */
            assessed_at: string;
            /**
             * Retention Days
             * @default 30
             * @constant
             */
            retention_days: 30;
            /** Retired Documents */
            retired_documents: boolean;
            /** Retirement Due */
            retirement_due: boolean;
            /** Retirement Time Unknown */
            retirement_time_unknown: boolean;
            /** Pending Vector Cleanup */
            pending_vector_cleanup: boolean;
            /** Failed Vector Cleanup */
            failed_vector_cleanup: boolean;
            /** Source Material Recorded */
            source_material_recorded: boolean;
        };
        /** KnowledgeSearchRequest */
        KnowledgeSearchRequest: {
            /** Question */
            question: string;
            /** Property Id */
            property_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Category */
            category?: string | null;
            /** Language */
            language?: string | null;
            /**
             * Metadata Matches
             * @default []
             */
            metadata_matches: components["schemas"]["SearchMetadataMatch"][];
            /**
             * Max Sources
             * @default 8
             */
            max_sources: number;
        };
        /** KnowledgeSearchResponse */
        KnowledgeSearchResponse: {
            status: components["schemas"]["KnowledgeSearchStatus"];
            /** Sources */
            sources: components["schemas"]["KnowledgeSourceResponse"][];
            /** Possible Conflict */
            possible_conflict: boolean;
            /** Retrieval Incomplete */
            retrieval_incomplete: boolean;
        };
        /**
         * KnowledgeSearchStatus
         * @enum {string}
         */
        KnowledgeSearchStatus: "found" | "no_trusted_sources" | "retrieval_incomplete" | "index_unavailable" | "review_required";
        /** KnowledgeSourceResponse */
        KnowledgeSourceResponse: {
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            /**
             * Document Version Id
             * Format: uuid
             */
            document_version_id: string;
            /**
             * Document Chunk Id
             * Format: uuid
             */
            document_chunk_id: string;
            /** Title */
            title: string;
            locator: components["schemas"]["ChunkLocatorResponse"];
            source_type: components["schemas"]["DocumentSourceType"];
            publication_status: components["schemas"]["pousada__modules__knowledge__domain__values__PublicationStatus"];
            /** Text */
            text: string;
        };
        /** LoginInput */
        LoginInput: {
            /**
             * Email
             * Format: email
             */
            email: string;
            /**
             * Password
             * Format: password
             */
            password: string;
        };
        /** LoginResponse */
        LoginResponse: {
            user: components["schemas"]["UserResponse"];
            /** Access Token */
            access_token: string;
            /**
             * Token Type
             * @default bearer
             * @constant
             */
            token_type: "bearer";
            /** Expires In */
            expires_in: number;
        };
        /** MembershipResponse */
        MembershipResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * User Id
             * Format: uuid
             */
            user_id: string;
            role: components["schemas"]["MembershipRole"];
            status: components["schemas"]["MembershipStatus"];
        };
        /**
         * MembershipRole
         * @enum {string}
         */
        MembershipRole: "owner" | "manager" | "attendant" | "finance";
        /**
         * MembershipStatus
         * @enum {string}
         */
        MembershipStatus: "active" | "disabled";
        /** MessageAttachmentMetadata */
        MessageAttachmentMetadata: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Message Id
             * Format: uuid
             */
            message_id: string;
            /** Index */
            index: number;
            origin: components["schemas"]["AttachmentOrigin"];
            status: components["schemas"]["AttachmentStatus"];
            /** Mime Type */
            mime_type: string;
            /** File Id */
            file_id: string | null;
            /** Original Name */
            original_name?: string | null;
            /** Size Bytes */
            size_bytes: number | null;
            /** Is Illustrative */
            is_illustrative: boolean;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Error Code */
            error_code: string | null;
        };
        /**
         * MessageAuthorType
         * @enum {string}
         */
        MessageAuthorType: "contact" | "member" | "agent";
        /** MessageClosureResponse */
        MessageClosureResponse: {
            /** Pending Messages */
            pending_messages: boolean;
            /** Uncertain Messages */
            uncertain_messages: boolean;
            /** Accepted Messages */
            accepted_messages: boolean;
        };
        /**
         * MessageContentType
         * @enum {string}
         */
        MessageContentType: "text" | "media";
        /**
         * MessageDirection
         * @enum {string}
         */
        MessageDirection: "inbound" | "internal" | "outbound";
        /** MessageMediaMetadata */
        MessageMediaMetadata: {
            /** Index */
            index: number;
            /** Mime Type */
            mime_type: string;
        };
        /** MessagePageResponse */
        MessagePageResponse: {
            /** Items */
            items: components["schemas"]["MessageResponse"][];
            /** Next Before Sequence */
            next_before_sequence: number | null;
        };
        /** MessageResponse */
        MessageResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            /** Sequence */
            sequence: number;
            direction: components["schemas"]["MessageDirection"];
            author_type: components["schemas"]["MessageAuthorType"];
            /** Author Membership Id */
            author_membership_id: string | null;
            content_type: components["schemas"]["MessageContentType"];
            status: components["schemas"]["MessageStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Body */
            body: string;
            /** Media */
            media: components["schemas"]["MessageMediaMetadata"][];
            /** Channel Id */
            channel_id: string | null;
            /** External Message Id */
            external_message_id: string | null;
            /** Error Code */
            error_code?: string | null;
        };
        /**
         * MessageStatus
         * @enum {string}
         */
        MessageStatus: "received" | "recorded" | "queued" | "sending" | "accepted" | "delivered" | "read" | "failed" | "cancelled" | "uncertain";
        MetadataScalar: string | number | boolean;
        /**
         * NewDocumentVersionMetadata
         * @description Complete metadata snapshot for a version using the latest server source.
         */
        NewDocumentVersionMetadata: {
            /** Category */
            category?: string | null;
            /** Language */
            language?: string | null;
            /** Metadata */
            metadata?: {
                [key: string]: string | number | boolean;
            };
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Property Id */
            property_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Current Version */
            expected_current_version: number;
        };
        /** NoteInput */
        NoteInput: {
            /** Body */
            body: string;
            /**
             * Client Message Key
             * Format: uuid
             */
            client_message_key: string;
        };
        /**
         * NotificationDeliveryChannel
         * @enum {string}
         */
        NotificationDeliveryChannel: "in_app";
        /** NotificationResponse */
        NotificationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /** Conversation Id */
            conversation_id: string | null;
            /** Handoff Id */
            handoff_id: string | null;
            /** Reservation Request Id */
            reservation_request_id: string | null;
            /** Reservation Property Id */
            reservation_property_id: string | null;
            delivery_channel: components["schemas"]["NotificationDeliveryChannel"];
            status: components["schemas"]["NotificationStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Read At */
            read_at: string | null;
        };
        /**
         * NotificationStatus
         * @enum {string}
         */
        NotificationStatus: "unread" | "read";
        /** ObservedAllocation */
        ObservedAllocation: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Version */
            version: number;
            kind: components["schemas"]["AllocationKind"];
            persisted_status: components["schemas"]["AllocationStatus"];
            effective_status: components["schemas"]["AllocationStatus"];
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimePeriodResponse"];
            /** Quantity */
            quantity: number;
            /** Expires At */
            expires_at: string | null;
        };
        /**
         * OccupancyBasis
         * @enum {string}
         */
        OccupancyBasis: "stay_date" | "time_slot";
        /**
         * OfferStatus
         * @enum {string}
         */
        OfferStatus: "available" | "future" | "unavailable" | "archived";
        /** OperationAccepted */
        OperationAccepted: {
            /**
             * Operation Id
             * Format: uuid
             */
            operation_id: string;
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            kind: components["schemas"]["OperationKind"];
            /**
             * Accepted At
             * Format: date-time
             */
            accepted_at: string;
            /** Status Url */
            status_url: string;
            /** Replayed */
            replayed: boolean;
        };
        /**
         * OperationKind
         * @enum {string}
         */
        OperationKind: "create_request" | "update_request" | "assign_request" | "close_request" | "create_booking" | "amend_booking" | "confirm_booking" | "cancel_booking";
        /** OperationResult */
        OperationResult: {
            /** Request Id */
            request_id?: string | null;
            /** Booking Id */
            booking_id?: string | null;
            /** Version */
            version: number;
            /** Status */
            status: string;
        };
        /** OperationRetryAccepted */
        OperationRetryAccepted: {
            /**
             * Operation Id
             * Format: uuid
             */
            operation_id: string;
            /**
             * Accepted Event Id
             * Format: uuid
             */
            accepted_event_id: string;
            /** Replayed */
            replayed: boolean;
            current_status: components["schemas"]["OperationStatus"];
        };
        /**
         * OperationState
         * @enum {string}
         */
        OperationState: "accepted" | "succeeded" | "blocked";
        /** OperationStatus */
        OperationStatus: {
            /**
             * Operation Id
             * Format: uuid
             */
            operation_id: string;
            kind: components["schemas"]["OperationKind"];
            logical_status: components["schemas"]["OperationState"];
            /** Effective Status */
            effective_status: string;
            /** Safe Error Code */
            safe_error_code: string | null;
            /**
             * Current Event Id
             * Format: uuid
             */
            current_event_id: string;
            accepted_result: components["schemas"]["OperationResult"] | null;
            /** Current Entity Version */
            current_entity_version: number | null;
            /** Current Entity Status */
            current_entity_status: string | null;
            /**
             * As Of
             * Format: date-time
             */
            as_of: string;
        };
        /** OwnerTransferInput */
        OwnerTransferInput: {
            /**
             * Membership Id
             * Format: uuid
             */
            membership_id: string;
        };
        /** PauseAgentInput */
        PauseAgentInput: {
            /** Expected Revision */
            expected_revision: number;
        };
        /**
         * PaymentRequirement
         * @enum {string}
         */
        PaymentRequirement: "unknown" | "none" | "required";
        /** PermissionResponse */
        PermissionResponse: {
            /** Read Team */
            read_team: boolean;
            /** Manage Team */
            manage_team: boolean;
            /** Transfer Owner */
            transfer_owner: boolean;
            /** Manage Files */
            manage_files: boolean;
            /** Manage Branding */
            manage_branding: boolean;
            /** Manage Channels */
            manage_channels: boolean;
            /** Manage Catalog */
            manage_catalog: boolean;
            /** Read Conversations */
            read_conversations: boolean;
            /** Handle Conversations */
            handle_conversations: boolean;
            /** Manage Conversation Policy */
            manage_conversation_policy: boolean;
        };
        /** PilotConfigurationData */
        PilotConfigurationData: {
            /**
             * Enabled Service Ids
             * @default []
             */
            enabled_service_ids: string[];
            /**
             * Availability Enabled
             * @default false
             */
            availability_enabled: boolean;
            /** Target Membership Id */
            target_membership_id?: string | null;
            /**
             * Rules
             * @default []
             */
            rules: components["schemas"]["PilotRuleData"][];
        };
        /** PilotPolicyResponse */
        PilotPolicyResponse: {
            /** Id */
            id: string | null;
            /** Revision */
            revision: number;
            configuration: components["schemas"]["PilotConfigurationData"];
            /** Updated By Membership Id */
            updated_by_membership_id: string | null;
            /** Updated At */
            updated_at: string | null;
        };
        /** PilotRuleData */
        PilotRuleData: {
            /** Code */
            code: string;
            /** Trigger Terms */
            trigger_terms: string[];
            /** Response */
            response: string;
            /** Handoff */
            handoff: boolean;
        };
        /** PolicyReviewInput */
        PolicyReviewInput: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Version */
            version: number;
        };
        /** PrepareCommunicationInput */
        PrepareCommunicationInput: {
            /**
             * Expected Event Id
             * Format: uuid
             */
            expected_event_id: string;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            /** Expected Control Version */
            expected_control_version: number;
        };
        /** PriceLookupResponse */
        PriceLookupResponse: {
            state: components["schemas"]["PriceState"];
            /** Amount Minor */
            amount_minor: number | null;
            /** Currency */
            currency: string | null;
            price_unit: components["schemas"]["PriceUnit"] | null;
            /** Rate Rule Id */
            rate_rule_id: string | null;
        };
        /**
         * PriceOrigin
         * @enum {string}
         */
        PriceOrigin: "fixed" | "quote";
        /** PricePartInput */
        PricePartInput: {
            origin: components["schemas"]["PriceOrigin"];
            price_unit: components["schemas"]["PriceUnit"];
            /** Unit Amount Minor */
            unit_amount_minor: number;
            /** Billing Units */
            billing_units: number;
            /** Reason */
            reason: string;
            /** Rate Rule Id */
            rate_rule_id?: string | null;
            /** Rate Version */
            rate_version?: number | null;
            /** Start Date */
            start_date?: string | null;
            /** End Date */
            end_date?: string | null;
            /** Quote Valid Until */
            quote_valid_until?: string | null;
        };
        /**
         * PriceState
         * @enum {string}
         */
        PriceState: "fixed" | "quote_required" | "missing" | "ambiguous" | "unavailable";
        /**
         * PriceUnit
         * @enum {string}
         */
        PriceUnit: "night" | "hour" | "person" | "booking";
        /**
         * PricingMode
         * @enum {string}
         */
        PricingMode: "fixed" | "quote";
        /**
         * ProcessingStatus
         * @enum {string}
         */
        ProcessingStatus: "queued" | "extracting" | "chunking" | "embedding" | "indexing" | "ready" | "failed";
        /** PropertyProfileResponse */
        PropertyProfileResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Name */
            name: string;
            /** Timezone */
            timezone: string;
            /** Description */
            description: string;
            /** Address */
            address: string;
            /** Latitude */
            latitude: string | null;
            /** Longitude */
            longitude: string | null;
            /** Phone */
            phone: string;
            /** Email */
            email: string;
            /** Website */
            website: string;
            /** Opening Hours */
            opening_hours: string;
            /** Amenities */
            amenities: components["schemas"]["AmenityInput"][];
            /** Version */
            version: number;
            /** Updated At */
            updated_at: string | null;
        };
        /** PropertyResponse */
        PropertyResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Name */
            name: string;
            /** Slug */
            slug: string;
            /** Timezone */
            timezone: string;
        };
        /**
         * PublicationJobStatus
         * @enum {string}
         */
        PublicationJobStatus: "queued" | "preparing" | "verifying" | "succeeded" | "failed" | "cancelled";
        /**
         * PublicationOperationKind
         * @enum {string}
         */
        PublicationOperationKind: "publication" | "vector_cleanup";
        /** PublicationOperationResponse */
        PublicationOperationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            kind: components["schemas"]["PublicationOperationKind"];
            /** Document Version Id */
            document_version_id: string | null;
            /** Document Revision */
            document_revision: number;
            /** Status */
            status: components["schemas"]["PublicationJobStatus"] | components["schemas"]["CleanupJobStatus"];
            current_event_status: components["schemas"]["EventStatus"];
            /** Attempt Generation */
            attempt_generation: number;
            /** Completed Batches */
            completed_batches: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Last Error Code */
            last_error_code: string | null;
        };
        /** PublicationRetryResponse */
        PublicationRetryResponse: {
            operation: components["schemas"]["PublicationOperationResponse"];
            /** Accepted Attempt Generation */
            accepted_attempt_generation: number;
        };
        /**
         * PublicationStatus
         * @enum {string}
         */
        "PublicationStatus-Input": "draft" | "published" | "archived";
        /** PublicationStatusResponse */
        PublicationStatusResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            /** Current Published Version Id */
            current_published_version_id: string | null;
            /** Publication Revision */
            publication_revision: number;
            latest_operation: components["schemas"]["PublicationOperationResponse"] | null;
        };
        /** PublishDocumentCommand */
        PublishDocumentCommand: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Current Version Id */
            expected_current_version_id: string | null;
            /** Expected Publication Revision */
            expected_publication_revision: number;
        };
        /** RateRuleResponse */
        RateRuleResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            /** Resource Type Id */
            resource_type_id: string | null;
            /** Service Id */
            service_id: string | null;
            price_unit: components["schemas"]["PriceUnit"];
            /** Amount Minor */
            amount_minor: number;
            /** Currency */
            currency: string;
            /** Valid From */
            valid_from: string | null;
            /** Valid Until */
            valid_until: string | null;
            status: components["schemas"]["pousada__modules__catalog__domain__pricing__PublicationStatus"];
        };
        /** ReindexActivePhysicalJobResponse */
        ReindexActivePhysicalJobResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            kind: components["schemas"]["IndexingJobKind"];
            /**
             * Vector Index Id
             * Format: uuid
             */
            vector_index_id: string;
            /** Generation */
            generation: number;
            status: components["schemas"]["IndexingJobStatus"];
            /** Expected Chunk Count */
            expected_chunk_count: number | null;
            /** Indexed Chunk Count */
            indexed_chunk_count: number;
            /** Error Code */
            error_code: string | null;
        };
        /** ReindexCampaignAcceptedResponse */
        ReindexCampaignAcceptedResponse: {
            result: components["schemas"]["ReindexCampaignStatusResponse"];
            /** Accepted Generation */
            accepted_generation: number;
            /** Replayed */
            replayed: boolean;
        };
        /** ReindexCampaignStatusResponse */
        ReindexCampaignStatusResponse: {
            /**
             * Operation Id
             * Format: uuid
             */
            operation_id: string;
            status: components["schemas"]["ReindexOperationStatus"];
            effective_status: components["schemas"]["ReindexOperationStatus"];
            /**
             * Expected Active Vector Index Id
             * Format: uuid
             */
            expected_active_vector_index_id: string;
            /** Active Index Id */
            active_index_id: string | null;
            active_index_status: components["schemas"]["VectorIndexStatus"] | null;
            /**
             * Target Index Id
             * Format: uuid
             */
            target_index_id: string;
            target_index_status: components["schemas"]["VectorIndexStatus"] | null;
            /** Target Profile Code */
            target_profile_code: string | null;
            /** Attempt Generation */
            attempt_generation: number;
            /** Event Sequence */
            event_sequence: number;
            current_event_status: components["schemas"]["EventStatus"] | null;
            /** Last Document Id */
            last_document_id: string | null;
            /** Last Source Job Id */
            last_source_job_id: string | null;
            /** Error Code */
            error_code: string | null;
            cleanup: components["schemas"]["CampaignCleanupResponse"] | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Started At */
            started_at: string | null;
            /** Finished At */
            finished_at: string | null;
        };
        /** ReindexDocumentVersionAcceptedResponse */
        ReindexDocumentVersionAcceptedResponse: {
            result: components["schemas"]["ReindexDocumentVersionResponse"];
            /** Accepted Generation */
            accepted_generation: number;
            /** Replayed */
            replayed: boolean;
        };
        /** ReindexDocumentVersionBody */
        ReindexDocumentVersionBody: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Expected Active Vector Index Id
             * Format: uuid
             */
            expected_active_vector_index_id: string;
        };
        /** ReindexDocumentVersionResponse */
        ReindexDocumentVersionResponse: {
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /**
             * Source Job Id
             * Format: uuid
             */
            source_job_id: string;
            /**
             * Source Vector Index Id
             * Format: uuid
             */
            source_vector_index_id: string;
            source_status: components["schemas"]["IndexingJobStatus"];
            /** Source Error Code */
            source_error_code: string | null;
            processing_status: components["schemas"]["ProcessingStatus"];
            /** Active Index Id */
            active_index_id: string | null;
            active_physical_job: components["schemas"]["ReindexActivePhysicalJobResponse"] | null;
            /** Active Index Ready */
            active_index_ready: boolean;
            publication_status: components["schemas"]["pousada__modules__knowledge__domain__values__PublicationStatus"];
            /** Publication Revision */
            publication_revision: number;
            job: components["schemas"]["ReindexJobResponse"];
        };
        /** ReindexJobResponse */
        ReindexJobResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            kind: components["schemas"]["IndexingJobKind"];
            /**
             * Vector Index Id
             * Format: uuid
             */
            vector_index_id: string;
            /** Generation */
            generation: number;
            status: components["schemas"]["IndexingJobStatus"];
            effective_status: components["schemas"]["IndexingJobStatus"];
            /** Expected Chunk Count */
            expected_chunk_count: number | null;
            /** Indexed Chunk Count */
            indexed_chunk_count: number;
            /** Confirmed Batch Count */
            confirmed_batch_count: number | null;
            /** Error Code */
            error_code: string | null;
        };
        /**
         * ReindexOperationStatus
         * @enum {string}
         */
        ReindexOperationStatus: "queued" | "copying" | "quiescing_sources" | "catching_up" | "succeeded" | "failed" | "cancelled";
        /** ReleaseBlockInput */
        ReleaseBlockInput: {
            /** Expected Version */
            expected_version: number;
        };
        /**
         * ReopenMode
         * @enum {string}
         */
        ReopenMode: "ai" | "waiting_human";
        /** RequestExportInput */
        RequestExportInput: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Confirmation Id
             * Format: uuid
             */
            confirmation_id: string;
            /**
             * Confirmation Token
             * Format: password
             */
            confirmation_token: string;
        };
        /** RequestPage */
        RequestPage: {
            /** Items */
            items: components["schemas"]["RequestResponse"][];
            /** Next After Id */
            next_after_id: string | null;
        };
        /** RequestResponse */
        RequestResponse: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Party Size */
            party_size?: number | null;
            /** Requested Dates */
            requested_dates?: {
                [key: string]: string;
            };
            /** Preferences */
            preferences?: {
                [key: string]: string;
            };
            /**
             * Missing Fields
             * @default []
             */
            missing_fields: string[];
            /** Assignee Id */
            assignee_id?: string | null;
            /**
             * Notes
             * @default
             */
            notes: string;
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Communications Url */
            communications_url: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            status: components["schemas"]["RequestStatus"];
            /** Attention Required */
            attention_required: boolean;
            /** Assignment Sequence */
            assignment_sequence: number;
            /** Close Reason */
            close_reason: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * RequestStatus
         * @enum {string}
         */
        RequestStatus: "open" | "closed" | "converted";
        /** ReservationChangeResponse */
        ReservationChangeResponse: {
            /**
             * Event Id
             * Format: uuid
             */
            event_id: string;
            /**
             * Occurred At
             * Format: date-time
             */
            occurred_at: string;
            /** Actor User Id */
            actor_user_id: string | null;
            /** Action */
            action: string;
            /** Details */
            details: {
                [key: string]: string;
            };
        };
        /** ReservationClosureResponse */
        ReservationClosureResponse: {
            /** Open Requests */
            open_requests: boolean;
            /** Pending Bookings */
            pending_bookings: boolean;
            /** Confirmed Bookings */
            confirmed_bookings: boolean;
        };
        /** ReservationHistoryResponse */
        ReservationHistoryResponse: {
            /**
             * Entity Id
             * Format: uuid
             */
            entity_id: string;
            /** Items */
            items: components["schemas"]["ReservationChangeResponse"][];
            /** Next After Occurred At */
            next_after_occurred_at: string | null;
            /** Next After Event Id */
            next_after_event_id: string | null;
        };
        /**
         * ReservationSupportKind
         * @enum {string}
         */
        ReservationSupportKind: "request" | "booking";
        /** ResetBrandingInput */
        ResetBrandingInput: {
            /** Expected Version */
            expected_version: number;
        };
        /**
         * ResourceKind
         * @enum {string}
         */
        ResourceKind: "room" | "chalet" | "space";
        /** ResourceResponse */
        ResourceResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Resource Type Id */
            resource_type_id: string | null;
            /** Code */
            code: string;
            /** Name */
            name: string;
            /** Description */
            description: string;
            /** Amenities */
            amenities: components["schemas"]["AmenityFact-Output"][];
            occupancy_basis: components["schemas"]["OccupancyBasis"];
            allocation_mode: components["schemas"]["AllocationMode"];
            /** Capacity */
            capacity: number;
            /** Guest Capacity */
            guest_capacity: number | null;
            status: components["schemas"]["OfferStatus"];
        };
        /** ResourceTypeResponse */
        ResourceTypeResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Name */
            name: string;
            kind: components["schemas"]["ResourceKind"];
            /** Description */
            description: string;
            /** Amenities */
            amenities: components["schemas"]["AmenityFact-Output"][];
            pricing_mode: components["schemas"]["PricingMode"];
            status: components["schemas"]["OfferStatus"];
        };
        /** RetentionGroupResponse */
        RetentionGroupResponse: {
            /** Input Due */
            input_due: boolean;
            /** Result Due */
            result_due: boolean;
            /** Unresolved Due */
            unresolved_due: boolean;
        };
        /** RetireDocumentCommand */
        RetireDocumentCommand: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Publication Revision */
            expected_publication_revision: number;
        };
        /** RetryCleanupCommand */
        RetryCleanupCommand: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Retirement Revision */
            expected_retirement_revision: number;
            /** Expected Attempt Generation */
            expected_attempt_generation: number;
        };
        /** RetryDocumentCommand */
        RetryDocumentCommand: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Generation */
            expected_generation: number;
        };
        /** RetryIndexCleanupBody */
        RetryIndexCleanupBody: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Attempt Generation */
            expected_attempt_generation: number;
        };
        /** RetryOperationInput */
        RetryOperationInput: {
            /**
             * Expected Event Id
             * Format: uuid
             */
            expected_event_id: string;
        };
        /** RetryPublicationCommand */
        RetryPublicationCommand: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Publication Revision */
            expected_publication_revision: number;
            /** Expected Attempt Generation */
            expected_attempt_generation: number;
        };
        /** RetryReindexCampaignBody */
        RetryReindexCampaignBody: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Attempt Generation */
            expected_attempt_generation: number;
        };
        /** RetryReindexJobBody */
        RetryReindexJobBody: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /** Expected Generation */
            expected_generation: number;
        };
        /** RunPage */
        RunPage: {
            /** Items */
            items: components["schemas"]["RunSummary"][];
            /** Next After Id */
            next_after_id: string | null;
        };
        /** RunResponse */
        RunResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Mode
             * @default simulation
             * @constant
             */
            mode: "simulation";
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /** Status */
            status: string;
            /** Recorded Status */
            recorded_status: string;
            /** Answer */
            answer: string | null;
            /** Handoff Code */
            handoff_code: string | null;
            /** Sources */
            sources: components["schemas"]["RunSourceResponse"][];
            usage: components["schemas"]["RunUsage"];
            /** Model Identity */
            model_identity: [
                string,
                string,
                string
            ] | null;
            /**
             * Started At
             * Format: date-time
             */
            started_at: string;
            /** Finished At */
            finished_at: string | null;
            /**
             * Deadline
             * Format: date-time
             */
            deadline: string;
            /**
             * As Of
             * Format: date-time
             */
            as_of: string;
            /** Input Removed At */
            input_removed_at?: string | null;
            /** Result Removed At */
            result_removed_at?: string | null;
        };
        /** RunSourceResponse */
        RunSourceResponse: {
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            /**
             * Document Version Id
             * Format: uuid
             */
            document_version_id: string;
            /**
             * Document Chunk Id
             * Format: uuid
             */
            document_chunk_id: string;
            /** Title */
            title: string;
            /** Available */
            available: boolean;
            /** Excerpt */
            excerpt: string | null;
            /** Locator */
            locator: {
                [key: string]: components["schemas"]["JsonValue"];
            };
        };
        /** RunSummary */
        RunSummary: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Mode
             * @default simulation
             * @constant
             */
            mode: "simulation";
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /** Status */
            status: string;
            /** Recorded Status */
            recorded_status: string;
            /**
             * Started At
             * Format: date-time
             */
            started_at: string;
            /** Finished At */
            finished_at: string | null;
            /** Input Removed At */
            input_removed_at?: string | null;
            /** Result Removed At */
            result_removed_at?: string | null;
        };
        /** RunUsage */
        RunUsage: {
            /** Input Tokens */
            input_tokens: number | null;
            /** Output Tokens */
            output_tokens: number | null;
            /** Estimated Cost */
            estimated_cost?: null;
            /**
             * Cost Status
             * @default unknown
             * @constant
             */
            cost_status: "unknown";
        };
        /** SaveAgentInput */
        SaveAgentInput: {
            /** Expected Revision */
            expected_revision: number;
            configuration: components["schemas"]["ConfigurationData"];
        };
        /** SavePilotPolicyInput */
        SavePilotPolicyInput: {
            /** Expected Revision */
            expected_revision: number;
            configuration: components["schemas"]["PilotConfigurationData"];
        };
        /** SavePropertyProfileInput */
        SavePropertyProfileInput: {
            /** Expected Version */
            expected_version: number;
            /** Name */
            name: string;
            /** Timezone */
            timezone: string;
            /**
             * Description
             * @default
             */
            description: string;
            /**
             * Address
             * @default
             */
            address: string;
            /** Latitude */
            latitude?: number | string | null;
            /** Longitude */
            longitude?: number | string | null;
            /**
             * Phone
             * @default
             */
            phone: string;
            /**
             * Email
             * @default
             */
            email: string;
            /**
             * Website
             * @default
             */
            website: string;
            /**
             * Opening Hours
             * @default
             */
            opening_hours: string;
            /**
             * Amenities
             * @default []
             */
            amenities: components["schemas"]["AmenityInput"][];
        };
        /** SearchMetadataMatch */
        SearchMetadataMatch: {
            /** Key */
            key: string;
            /** Value */
            value: string | number | boolean;
        };
        /** SegmentResponse */
        SegmentResponse: {
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimePeriodResponse"];
            /** Occupied */
            occupied: number;
            /** Free */
            free: number;
            /** Can Allocate */
            can_allocate: boolean;
        };
        /**
         * SelectCommercialMediaInput
         * @description Select a published media item without accepting a URL or file ID.
         */
        SelectCommercialMediaInput: {
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Media Id
             * Format: uuid
             */
            media_id: string;
            /**
             * Body
             * @default
             */
            body: string;
            /**
             * Client Message Key
             * Format: uuid
             */
            client_message_key: string;
            /** Expected Control Version */
            expected_control_version: number;
        };
        /** SendTextInput */
        SendTextInput: {
            /** Body */
            body: string;
            /**
             * Client Message Key
             * Format: uuid
             */
            client_message_key: string;
            /** Expected Control Version */
            expected_control_version: number;
        };
        /**
         * ServiceKind
         * @enum {string}
         */
        ServiceKind: "day_use" | "meal" | "coffee" | "event" | "other";
        /** ServiceResponse */
        ServiceResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Name */
            name: string;
            kind: components["schemas"]["ServiceKind"];
            /** Description */
            description: string;
            /** Requires Human */
            requires_human: boolean;
            /** Requires Schedule */
            requires_schedule: boolean;
            /** Requires Advance Payment */
            requires_advance_payment: boolean;
            /** Inventory Resource Id */
            inventory_resource_id: string | null;
            pricing_mode: components["schemas"]["PricingMode"];
            status: components["schemas"]["OfferStatus"];
        };
        /** SimulateInput */
        SimulateInput: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Question */
            question: string;
            /**
             * History
             * @default []
             */
            history: components["schemas"]["HistoryInput"][];
        };
        /** StartReindexCampaignBody */
        StartReindexCampaignBody: {
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            /**
             * Expected Active Vector Index Id
             * Format: uuid
             */
            expected_active_vector_index_id: string;
            /** Profile Code */
            profile_code: string;
        };
        /** StayInput */
        StayInput: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            basis: "stay_date";
            /**
             * Start Date
             * Format: date
             */
            start_date: string;
            /**
             * End Date
             * Format: date
             */
            end_date: string;
        };
        /** SupportBookingResponse */
        SupportBookingResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Reference */
            reference: string;
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id: string | null;
            /** Reservation Request Id */
            reservation_request_id: string | null;
            /** Version */
            version: number;
            /** Content Revision */
            content_revision: number;
            /** Currency */
            currency: string;
            /** Total Minor */
            total_minor: number;
            status: components["schemas"]["BookingStatus"];
            /** Items */
            items: components["schemas"]["BookingItemResponse"][];
            terms: components["schemas"]["SupportTermsResponse"];
            acceptance: components["schemas"]["AcceptanceInput"] | null;
            /**
             * Created By Membership Id
             * Format: uuid
             */
            created_by_membership_id: string;
            /** Confirmed By Membership Id */
            confirmed_by_membership_id: string | null;
            /** Confirmed At */
            confirmed_at: string | null;
            /** Cancelled At */
            cancelled_at: string | null;
            /** Cancel Reason */
            cancel_reason: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /** SupportChannelConnectionResponse */
        SupportChannelConnectionResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Provider */
            provider: string;
            /** Environment */
            environment: string;
            /** Version */
            version: number;
            status: components["schemas"]["ChannelStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Inbound Verified At */
            inbound_verified_at: string | null;
            /** Outbound Verified At */
            outbound_verified_at: string | null;
            /** Last Checked At */
            last_checked_at: string | null;
            /** Connected At */
            connected_at: string | null;
            /** Disconnected At */
            disconnected_at: string | null;
        };
        /** SupportChannelResponse */
        SupportChannelResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Kind
             * @default whatsapp
             * @constant
             */
            kind: "whatsapp";
            /** Display Name */
            display_name: string;
            /** Address */
            address: string;
            status: components["schemas"]["ChannelStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            connection: components["schemas"]["SupportChannelConnectionResponse"] | null;
        };
        /** SupportConversationResponse */
        SupportConversationResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Contact Identity Id
             * Format: uuid
             */
            contact_identity_id: string;
            /**
             * Channel Id
             * Format: uuid
             */
            channel_id: string;
            mode: components["schemas"]["ConversationMode"];
            status: components["schemas"]["ConversationStatus"];
            /** Control Version */
            control_version: number;
            /** Next Sequence */
            next_sequence: number;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /** Assigned Membership Id */
            assigned_membership_id: string | null;
            /** Last Message At */
            last_message_at: string | null;
            /** Closed At */
            closed_at: string | null;
        };
        /** SupportDocumentVersionResponse */
        SupportDocumentVersionResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Document Id
             * Format: uuid
             */
            document_id: string;
            /** Title */
            title: string;
            source_type: components["schemas"]["DocumentSourceType"];
            document_status: components["schemas"]["DocumentStatus"];
            /**
             * Document Created At
             * Format: date-time
             */
            document_created_at: string;
            /**
             * Document Updated At
             * Format: date-time
             */
            document_updated_at: string;
            /**
             * Document Created By Membership Id
             * Format: uuid
             */
            document_created_by_membership_id: string;
            /**
             * Version Id
             * Format: uuid
             */
            version_id: string;
            /** Version */
            version: number;
            /** Source Text */
            source_text: string | null;
            /** File Id */
            file_id: string | null;
            scope: components["schemas"]["DocumentScopeResponse"];
            /** Content Hash */
            content_hash: string;
            /** Category */
            category: string | null;
            /** Language */
            language: string | null;
            /** Valid From */
            valid_from: string | null;
            /** Valid Until */
            valid_until: string | null;
            processing_status: components["schemas"]["ProcessingStatus"];
            publication_status: components["schemas"]["pousada__modules__knowledge__domain__values__PublicationStatus"];
            /** Error Code */
            error_code: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
            /**
             * Created By Membership Id
             * Format: uuid
             */
            created_by_membership_id: string;
            /** Published At */
            published_at: string | null;
        };
        /** SupportGrantListResponse */
        SupportGrantListResponse: {
            /** Items */
            items: components["schemas"]["SupportGrantResponse"][];
        };
        /** SupportGrantResponse */
        SupportGrantResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /**
             * Operator User Id
             * Format: uuid
             */
            operator_user_id: string;
            /** Operator Revision */
            operator_revision: number;
            /**
             * Client Request Key
             * Format: uuid
             */
            client_request_key: string;
            scope: components["schemas"]["SupportScope"];
            /**
             * Granted By Membership Id
             * Format: uuid
             */
            granted_by_membership_id: string;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Expires At
             * Format: date-time
             */
            expires_at: string;
            /** Revoked At */
            revoked_at: string | null;
            /** Revoked By Membership Id */
            revoked_by_membership_id: string | null;
            status: components["schemas"]["SupportStatus"];
        };
        /** SupportMessageMediaResponse */
        SupportMessageMediaResponse: {
            /** Index */
            index: number;
            /** Mime Type */
            mime_type: string;
        };
        /** SupportMessageResponse */
        SupportMessageResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            /** Sequence */
            sequence: number;
            direction: components["schemas"]["MessageDirection"];
            author_type: components["schemas"]["MessageAuthorType"];
            /** Author Membership Id */
            author_membership_id: string | null;
            content_type: components["schemas"]["MessageContentType"];
            status: components["schemas"]["MessageStatus"];
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Body */
            body: string;
            /** Media */
            media: components["schemas"]["SupportMessageMediaResponse"][];
            /** Channel Id */
            channel_id: string | null;
            /** Error Code */
            error_code: string | null;
        };
        /** SupportRequestResponse */
        SupportRequestResponse: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Party Size */
            party_size?: number | null;
            /** Requested Dates */
            requested_dates?: {
                [key: string]: string;
            };
            /** Preferences */
            preferences?: {
                [key: string]: string;
            };
            /**
             * Missing Fields
             * @default []
             */
            missing_fields: string[];
            /** Assignee Id */
            assignee_id?: string | null;
            /**
             * Notes
             * @default
             */
            notes: string;
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            /**
             * Property Id
             * Format: uuid
             */
            property_id: string;
            /** Version */
            version: number;
            status: components["schemas"]["RequestStatus"];
            /** Attention Required */
            attention_required: boolean;
            /** Assignment Sequence */
            assignment_sequence: number;
            /** Close Reason */
            close_reason: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /**
             * Updated At
             * Format: date-time
             */
            updated_at: string;
        };
        /**
         * SupportScope
         * @enum {string}
         */
        SupportScope: "property_profile" | "property_catalog" | "property_reservations" | "property_knowledge" | "property_channels" | "property_conversations";
        /**
         * SupportStatus
         * @enum {string}
         */
        SupportStatus: "active" | "expired" | "revoked" | "operator_disabled" | "invalidated" | "not_started";
        /** SupportTermsResponse */
        SupportTermsResponse: {
            /** Terms Hash */
            terms_hash: string;
            /** Currency */
            currency: string;
            /** Total Minor */
            total_minor: number;
            conditions: components["schemas"]["ConditionsInput"];
            /** Approved By Membership Id */
            approved_by_membership_id: string | null;
            /** Approved At */
            approved_at: string | null;
        };
        /**
         * TenantClosureStatus
         * @enum {string}
         */
        TenantClosureStatus: "grace" | "withdrawn" | "awaiting_disposal";
        /** TenantContextResponse */
        TenantContextResponse: {
            /**
             * Tenant Id
             * Format: uuid
             */
            tenant_id: string;
            membership: components["schemas"]["MembershipResponse"];
            /** Property Id */
            property_id: string | null;
            permissions: components["schemas"]["PermissionResponse"];
        };
        /** TenantResponse */
        TenantResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Name */
            name: string;
            /** Slug */
            slug: string;
            membership: components["schemas"]["MembershipResponse"];
        };
        /** TermsPreview */
        TermsPreview: {
            terms: components["schemas"]["TermsResponse"] | null;
            /** Blockers */
            blockers: string[];
            /**
             * Evaluated At
             * Format: date-time
             */
            evaluated_at: string;
        };
        /** TermsResponse */
        TermsResponse: {
            /** Terms Hash */
            terms_hash: string;
            /** Currency */
            currency: string;
            /** Total Minor */
            total_minor: number;
            /** Source */
            source: {
                [key: string]: unknown;
            };
            conditions: components["schemas"]["ConditionsInput"];
            /** Approved By Membership Id */
            approved_by_membership_id: string | null;
            /** Approved At */
            approved_at: string | null;
        };
        /** TimePeriodResponse */
        TimePeriodResponse: {
            /**
             * Basis
             * @default time_slot
             * @constant
             */
            basis: "time_slot";
            /**
             * Start At
             * Format: date-time
             */
            start_at: string;
            /**
             * End At
             * Format: date-time
             */
            end_at: string;
        };
        /** TimeSlotInput */
        TimeSlotInput: {
            /**
             * @description discriminator enum property added by openapi-typescript
             * @enum {string}
             */
            basis: "time_slot";
            /**
             * Start Local
             * Format: date-time
             */
            start_local: string;
            /**
             * End Local
             * Format: date-time
             */
            end_local: string;
        };
        /** TransferInput */
        TransferInput: {
            /** Expected Control Version */
            expected_control_version: number;
            /**
             * Target Membership Id
             * Format: uuid
             */
            target_membership_id: string;
        };
        /** TurnPage */
        TurnPage: {
            /** Items */
            items: components["schemas"]["TurnSummary"][];
            /** Next After Id */
            next_after_id: string | null;
        };
        /** TurnResponse */
        TurnResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Mode
             * @default pilot
             * @constant
             */
            mode: "pilot";
            /** Property Id */
            property_id: string | null;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            /**
             * Trigger Message Id
             * Format: uuid
             */
            trigger_message_id: string;
            /** Version Id */
            version_id: string | null;
            /** Status */
            status: string;
            /** Recorded Status */
            recorded_status: string;
            /** Input Removed At */
            input_removed_at?: string | null;
            /** Result Removed At */
            result_removed_at?: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Finished At */
            finished_at: string | null;
            /** Agent Id */
            agent_id: string | null;
            /** Agent Revision */
            agent_revision: number;
            /** Policy Revision */
            policy_revision: number;
            /** Control Version */
            control_version: number;
            /** Action */
            action: ("reply" | "collect" | "availability" | "handoff") | null;
            /** Reason Code */
            reason_code: string | null;
            /** Policy Rule Code */
            policy_rule_code: string | null;
            /** Answer */
            answer: string | null;
            /** Sources */
            sources: components["schemas"]["RunSourceResponse"][];
            usage: components["schemas"]["RunUsage"];
            /** Model Identity */
            model_identity: [
                string,
                string,
                string
            ] | null;
            /** Output Message Id */
            output_message_id: string | null;
            /** Output Status */
            output_status: string | null;
            /** Handoff Id */
            handoff_id: string | null;
            /**
             * Notification Status
             * @enum {string}
             */
            notification_status: "not_required" | "sent" | "no_recipient";
            /** Request Id */
            request_id: string | null;
            /** Request Version */
            request_version: number | null;
            /**
             * Deadline
             * Format: date-time
             */
            deadline: string;
            /**
             * As Of
             * Format: date-time
             */
            as_of: string;
        };
        /** TurnSummary */
        TurnSummary: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Mode
             * @default pilot
             * @constant
             */
            mode: "pilot";
            /** Property Id */
            property_id: string | null;
            /**
             * Conversation Id
             * Format: uuid
             */
            conversation_id: string;
            /**
             * Trigger Message Id
             * Format: uuid
             */
            trigger_message_id: string;
            /** Version Id */
            version_id: string | null;
            /** Status */
            status: string;
            /** Recorded Status */
            recorded_status: string;
            /** Input Removed At */
            input_removed_at?: string | null;
            /** Result Removed At */
            result_removed_at?: string | null;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
            /** Finished At */
            finished_at: string | null;
        };
        /** UpdateBlockInput */
        UpdateBlockInput: {
            /** Expected Version */
            expected_version: number;
            /** Period */
            period: components["schemas"]["StayInput"] | components["schemas"]["TimeSlotInput"];
            /** Quantity */
            quantity: number;
            /** Reason */
            reason: string;
        };
        /** UpdateCommercialMediaInput */
        UpdateCommercialMediaInput: {
            /**
             * File Id
             * Format: uuid
             */
            file_id: string;
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /**
             * Caption
             * @default
             */
            caption: string;
            /** Is Illustrative */
            is_illustrative: boolean;
            /** @default draft */
            status: components["schemas"]["PublicationStatus-Input"];
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Expected Version */
            expected_version: number;
        };
        /** UpdateMemberInput */
        UpdateMemberInput: {
            role?: components["schemas"]["MembershipRole"] | null;
            status?: components["schemas"]["MembershipStatus"] | null;
        };
        /** UpdatePolicyInput */
        UpdatePolicyInput: {
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Resource Id */
            resource_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Code */
            code: string;
            /** Content */
            content: string;
            /** @default draft */
            status: components["schemas"]["PublicationStatus-Input"];
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** Expected Version */
            expected_version: number;
        };
        /** UpdateRateInput */
        UpdateRateInput: {
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            price_unit: components["schemas"]["PriceUnit"];
            /** Amount Minor */
            amount_minor: number;
            /** Currency */
            currency: string;
            /** Valid From */
            valid_from?: string | null;
            /** Valid Until */
            valid_until?: string | null;
            /** @default draft */
            status: components["schemas"]["PublicationStatus-Input"];
            /** Expected Version */
            expected_version: number;
        };
        /** UpdateRequestInput */
        UpdateRequestInput: {
            /**
             * Contact Id
             * Format: uuid
             */
            contact_id: string;
            /** Conversation Id */
            conversation_id?: string | null;
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Service Id */
            service_id?: string | null;
            /** Party Size */
            party_size?: number | null;
            /** Requested Dates */
            requested_dates?: {
                [key: string]: string;
            };
            /** Preferences */
            preferences?: {
                [key: string]: string;
            };
            /**
             * Missing Fields
             * @default []
             */
            missing_fields: string[];
            /** Assignee Id */
            assignee_id?: string | null;
            /**
             * Notes
             * @default
             */
            notes: string;
            /**
             * Client Operation Key
             * Format: uuid
             */
            client_operation_key: string;
            /** Expected Version */
            expected_version: number;
        };
        /** UpdateResourceInput */
        UpdateResourceInput: {
            /** Resource Type Id */
            resource_type_id?: string | null;
            /** Code */
            code: string;
            /** Name */
            name: string;
            /**
             * Description
             * @default
             */
            description: string;
            /** Amenities */
            amenities?: components["schemas"]["AmenityFact-Input"][];
            occupancy_basis: components["schemas"]["OccupancyBasis"];
            allocation_mode: components["schemas"]["AllocationMode"];
            /** Capacity */
            capacity: number;
            /** Guest Capacity */
            guest_capacity?: number | null;
            /** @default future */
            status: components["schemas"]["OfferStatus"];
            /** Expected Version */
            expected_version: number;
            /** Inventory Change Reason */
            inventory_change_reason?: string | null;
        };
        /** UpdateResourceTypeInput */
        UpdateResourceTypeInput: {
            /** Name */
            name: string;
            kind: components["schemas"]["ResourceKind"];
            /**
             * Description
             * @default
             */
            description: string;
            /** Amenities */
            amenities?: components["schemas"]["AmenityFact-Input"][];
            pricing_mode: components["schemas"]["PricingMode"];
            /** @default future */
            status: components["schemas"]["OfferStatus"];
            /** Expected Version */
            expected_version: number;
        };
        /** UpdateServiceInput */
        UpdateServiceInput: {
            /** Name */
            name: string;
            kind: components["schemas"]["ServiceKind"];
            /**
             * Description
             * @default
             */
            description: string;
            /** Requires Human */
            requires_human: boolean;
            /** Requires Schedule */
            requires_schedule: boolean;
            /** Requires Advance Payment */
            requires_advance_payment: boolean;
            /** Inventory Resource Id */
            inventory_resource_id?: string | null;
            pricing_mode: components["schemas"]["PricingMode"];
            /** @default future */
            status: components["schemas"]["OfferStatus"];
            /** Expected Version */
            expected_version: number;
        };
        /** UserResponse */
        UserResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /** Name */
            name: string;
            /**
             * Email
             * Format: email
             */
            email: string;
        };
        /** ValidationError */
        ValidationError: {
            /** Location */
            loc: (string | number)[];
            /** Message */
            msg: string;
            /** Error Type */
            type: string;
            /** Input */
            input?: unknown;
            /** Context */
            ctx?: Record<string, never>;
        };
        /**
         * VectorIndexStatus
         * @enum {string}
         */
        VectorIndexStatus: "building" | "ready" | "active" | "retiring" | "failed" | "retired";
        /**
         * VersionInput
         * @description Expected entity version required by archive operations.
         */
        VersionInput: {
            /** Expected Version */
            expected_version: number;
        };
        /** VersionPage */
        VersionPage: {
            /** Items */
            items: components["schemas"]["VersionResponse"][];
            /** Next After Version */
            next_after_version: number | null;
        };
        /** VersionResponse */
        VersionResponse: {
            /**
             * Id
             * Format: uuid
             */
            id: string;
            /**
             * Agent Id
             * Format: uuid
             */
            agent_id: string;
            /** Version */
            version: number;
            configuration: components["schemas"]["ConfigurationData"];
            /**
             * Created By Membership Id
             * Format: uuid
             */
            created_by_membership_id: string;
            /**
             * Created At
             * Format: date-time
             */
            created_at: string;
        };
        /** WithdrawClosureInput */
        WithdrawClosureInput: {
            /**
             * Password
             * Format: password
             */
            password: string;
        };
        /**
         * PublicationStatus
         * @enum {string}
         */
        pousada__modules__catalog__domain__pricing__PublicationStatus: "draft" | "published" | "archived";
        /**
         * PublicationStatus
         * @enum {string}
         */
        pousada__modules__knowledge__domain__values__PublicationStatus: "draft" | "published" | "superseded" | "archived";
    };
    responses: never;
    parameters: never;
    requestBodies: never;
    headers: never;
    pathItems: never;
}
export type $defs = Record<string, never>;
export interface operations {
    get_agent_api_v1_tenants__tenant_id__agent_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    save_agent_api_v1_tenants__tenant_id__agent_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SaveAgentInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    versions_api_v1_tenants__tenant_id__agent_versions_get: {
        parameters: {
            query?: {
                after_version?: number;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VersionPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_policy_api_v1_tenants__tenant_id__agent_pilot_policy_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PilotPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    save_policy_api_v1_tenants__tenant_id__agent_pilot_policy_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SavePilotPolicyInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PilotPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_version_api_v1_tenants__tenant_id__agent_versions__version_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                version_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["VersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_simulations_api_v1_tenants__tenant_id__agent_simulations_get: {
        parameters: {
            query?: {
                after_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RunPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    simulate_api_v1_tenants__tenant_id__agent_simulations_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SimulateInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RunResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_simulation_api_v1_tenants__tenant_id__agent_simulations__run_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                run_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RunResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    activate_api_v1_tenants__tenant_id__agent_activate_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ActivateAgentInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    pause_api_v1_tenants__tenant_id__agent_pause_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PauseAgentInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgentResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_turns_api_v1_tenants__tenant_id__agent_turns_get: {
        parameters: {
            query?: {
                property_id?: string | null;
                conversation_id?: string | null;
                after_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_turn_api_v1_tenants__tenant_id__agent_turns__turn_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                turn_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TurnResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    health_health_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: string;
                    };
                };
            };
        };
    };
    ready_ready_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: string;
                    };
                };
            };
            /** @description Serviço indisponível */
            503: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    activation_request_api_v1_auth_activation_request_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EmailInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: string;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    activation_confirm_api_v1_auth_activation_confirm_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    login_api_v1_auth_login_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["LoginInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["LoginResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    me_api_v1_auth_me_get: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["UserResponse"];
                };
            };
        };
    };
    logout_api_v1_auth_logout_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
        };
    };
    recovery_request_api_v1_auth_recovery_request_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["EmailInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: string;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    recovery_confirm_api_v1_auth_recovery_confirm_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    tenants_api_v1_tenants_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TenantResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    context_api_v1_tenants__tenant_id__context_get: {
        parameters: {
            query?: {
                property_id?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TenantContextResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    properties_api_v1_tenants__tenant_id__properties_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PropertyResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    members_api_v1_tenants__tenant_id__members_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MembershipResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    invitations_api_v1_tenants__tenant_id__invitations_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["InvitationResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_invitation_api_v1_tenants__tenant_id__invitations_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["InviteInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: string;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_invitation_api_v1_tenants__tenant_id__invitations__invitation_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                invitation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    accept_invitation_api_v1_invitations_accept_post: {
        parameters: {
            query?: never;
            header?: never;
            path?: never;
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AcceptInvitationInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": {
                        [key: string]: string;
                    };
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_member_api_v1_tenants__tenant_id__members__membership_id__patch: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                membership_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateMemberInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MembershipResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    transfer_owner_api_v1_tenants__tenant_id__owner_transfer_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["OwnerTransferInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    upload_file_api_v1_tenants__tenant_id__files_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_upload_file_api_v1_tenants__tenant_id__files_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FileMetadataResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_file_metadata_api_v1_tenants__tenant_id__files__file_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                file_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["FileMetadataResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_file_content_api_v1_tenants__tenant_id__files__file_id__content_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                file_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_document_text_api_v1_tenants__tenant_id__knowledge_documents_text_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateDocumentTextCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_document_upload_api_v1_tenants__tenant_id__knowledge_documents_upload_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_create_document_upload_api_v1_tenants__tenant_id__knowledge_documents_upload_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_document_version_text_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_text_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateDocumentVersionTextCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_document_version_upload_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_upload_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_create_document_version_upload_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_upload_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_documents_api_v1_tenants__tenant_id__knowledge_documents_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                category?: string | null;
                language?: string | null;
                property_id?: string | null;
                resource_id?: string | null;
                service_id?: string | null;
                processing_status?: components["schemas"]["ProcessingStatus"] | null;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentSummaryPageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_document_api_v1_tenants__tenant_id__knowledge_documents__document_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    delete_document_api_v1_tenants__tenant_id__knowledge_documents__document_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetireDocumentCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentCleanupResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_document_versions_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionPageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_document_version_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_number__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_document_chunks_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_number__chunks_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_number: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentChunkPageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_document_ingestion_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_number__retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_number: number;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryDocumentCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_metadata_version_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions_metadata_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NewDocumentVersionMetadata"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_document_publication_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__publish_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PublishDocumentCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationOperationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_document_publication_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__publish_retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryPublicationCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationRetryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_document_publication_status_api_v1_tenants__tenant_id__knowledge_documents__document_id__publication_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationStatusResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_document_version_reindex_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__reindex_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReindexDocumentVersionBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReindexDocumentVersionAcceptedResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_document_version_reindex_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__reindex__job_id__retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_id: string;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryReindexJobBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReindexDocumentVersionAcceptedResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_document_version_reindex_status_api_v1_tenants__tenant_id__knowledge_documents__document_id__versions__version_id__reindex__job_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                version_id: string;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReindexDocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_index_reindex_api_v1_tenants__tenant_id__knowledge_vector_indexes_reindex_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["StartReindexCampaignBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReindexCampaignAcceptedResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_index_reindex_status_api_v1_tenants__tenant_id__knowledge_vector_indexes_reindex__operation_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                operation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReindexCampaignStatusResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_index_reindex_api_v1_tenants__tenant_id__knowledge_vector_indexes_reindex__operation_id__retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                operation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryReindexCampaignBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReindexCampaignAcceptedResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_index_cleanups_api_v1_tenants__tenant_id__knowledge_vector_indexes__vector_index_id__cleanups_get: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
                vector_index_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IndexCleanupPageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_index_cleanup_status_api_v1_tenants__tenant_id__knowledge_vector_indexes__vector_index_id__cleanups__cleanup_job_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                vector_index_id: string;
                cleanup_job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IndexCleanupResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_index_cleanup_api_v1_tenants__tenant_id__knowledge_vector_indexes__vector_index_id__cleanups__cleanup_job_id__retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                vector_index_id: string;
                cleanup_job_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryIndexCleanupBody"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["IndexCleanupRetryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_document_api_v1_tenants__tenant_id__knowledge_documents__document_id__archive_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetireDocumentCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentCleanupResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_document_cleanup_api_v1_tenants__tenant_id__knowledge_documents__document_id__cleanup__cleanup_job_id__retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
                cleanup_job_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryCleanupCommand"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PublicationRetryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_document_operations_api_v1_tenants__tenant_id__knowledge_documents__document_id__operations_get: {
        parameters: {
            query?: {
                limit?: number;
                cursor?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
                document_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DocumentOperationsResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    search_knowledge_sources_api_v1_tenants__tenant_id__knowledge_search_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["KnowledgeSearchRequest"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["KnowledgeSearchResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_branding_api_v1_tenants__tenant_id__branding_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BrandingResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    save_branding_api_v1_tenants__tenant_id__branding_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BrandingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BrandingResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_branding_api_v1_tenants__tenant_id__branding_preview_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BrandingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BrandingResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reset_branding_api_v1_tenants__tenant_id__branding_reset_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ResetBrandingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BrandingResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_data_requests_api_v1_tenants__tenant_id__data_requests_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DataRequestListResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_data_lifecycle_api_v1_tenants__tenant_id__data_requests_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DataRequestInput"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DataRequestResponse"];
                };
            };
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["DataRequestResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_closure_readiness_api_v1_tenants__tenant_id__closure_readiness_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClosureReadinessResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_ai_retention_readiness_api_v1_tenants__tenant_id__ai_retention_readiness_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AiRetentionReadinessResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_knowledge_retention_readiness_api_v1_tenants__tenant_id__knowledge_retention_readiness_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["KnowledgeRetentionReadinessResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_conversation_retention_readiness_api_v1_tenants__tenant_id__conversation_retention_readiness_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationRetentionReadinessResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    confirm_closure_api_v1_tenants__tenant_id__closures_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmClosureInput"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClosureResponse"];
                };
            };
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClosureResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_closure_api_v1_tenants__tenant_id__closures__closure_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                closure_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClosureResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    withdraw_closure_api_v1_tenants__tenant_id__closures__closure_id__withdraw_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                closure_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["WithdrawClosureInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ClosureResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    confirm_export_api_v1_tenants__tenant_id__exports_confirmations_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmExportInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportConfirmationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_export_api_v1_tenants__tenant_id__exports_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RequestExportInput"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportJobResponse"];
                };
            };
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportJobResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_export_api_v1_tenants__tenant_id__exports__job_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportJobResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    issue_export_download_access_api_v1_tenants__tenant_id__exports__job_id__download_access_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ExportDownloadAccessInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ExportDownloadAccessResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    download_export_api_v1_tenants__tenant_id__exports__job_id__download_get: {
        parameters: {
            query?: never;
            header: {
                "X-Export-Ticket": string;
                "X-Export-Token": string;
            };
            path: {
                tenant_id: string;
                job_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/zip": string;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_support_api_v1_tenants__tenant_id__support_grants_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportGrantListResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    grant_support_api_v1_tenants__tenant_id__support_grants_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["GrantSupportInput"];
            };
        };
        responses: {
            /** @description OK */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportGrantResponse"];
                };
            };
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportGrantResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    revoke_support_api_v1_tenants__tenant_id__support_grants__grant_id__revoke_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportGrantResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_profile_api_v1_support_tenants__tenant_id__grants__grant_id__profile_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PropertyProfileResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_catalog_api_v1_support_tenants__tenant_id__grants__grant_id__catalog__kind___item_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
                kind: components["schemas"]["CatalogSupportKind"];
                item_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceTypeResponse"] | components["schemas"]["ResourceResponse"] | components["schemas"]["ServiceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_reservation_api_v1_support_tenants__tenant_id__grants__grant_id__reservations__kind___item_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
                kind: components["schemas"]["ReservationSupportKind"];
                item_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportRequestResponse"] | components["schemas"]["SupportBookingResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_knowledge_version_api_v1_support_tenants__tenant_id__grants__grant_id__knowledge_documents__document_id__versions__version_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
                document_id: string;
                version_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportDocumentVersionResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_channel_api_v1_support_tenants__tenant_id__grants__grant_id__channels__channel_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
                channel_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportChannelResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_conversation_api_v1_support_tenants__tenant_id__grants__grant_id__conversations__conversation_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportConversationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_support_message_api_v1_support_tenants__tenant_id__grants__grant_id__conversations__conversation_id__messages__message_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                grant_id: string;
                conversation_id: string;
                message_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["SupportMessageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_channels_api_v1_tenants__tenant_id__channels_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_channel_api_v1_tenants__tenant_id__channels_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateChannelInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_channel_api_v1_tenants__tenant_id__channels__channel_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                channel_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    configure_connection_api_v1_tenants__tenant_id__channels__channel_id__connections_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                channel_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfigureConnectionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    disconnect_channel_api_v1_tenants__tenant_id__channels__channel_id__disconnect_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                channel_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["DisconnectChannelInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ChannelResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    receive_twilio_webhook_webhooks_twilio__connection_id__post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    receive_twilio_delivery_status_webhooks_twilio__connection_id__messages__message_id__dispatches__dispatch_id__status_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                connection_id: string;
                message_id: string;
                dispatch_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_resource_types_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceTypeResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateResourceTypeInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceTypeResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types__resource_type_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_type_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceTypeResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types__resource_type_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_type_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateResourceTypeInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceTypeResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_resource_type_api_v1_tenants__tenant_id__properties__property_id__catalog_resource_types__resource_type_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_type_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_resources_api_v1_tenants__tenant_id__properties__property_id__catalog_resources_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateResourceInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources__resource_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources__resource_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateResourceInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ResourceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_resource_api_v1_tenants__tenant_id__properties__property_id__catalog_resources__resource_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_services_api_v1_tenants__tenant_id__properties__property_id__catalog_services_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateServiceInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services__service_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                service_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services__service_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                service_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateServiceInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ServiceResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_service_api_v1_tenants__tenant_id__properties__property_id__catalog_services__service_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                service_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    agenda_api_v1_tenants__tenant_id__properties__property_id__bookings_agenda_get: {
        parameters: {
            query: {
                start_date: string;
                end_date?: string | null;
                resource_id?: string | null;
                after_resource_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AgendaResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    availability_api_v1_tenants__tenant_id__properties__property_id__bookings_resources__resource_id__availability_get: {
        parameters: {
            query: {
                basis: components["schemas"]["OccupancyBasis"];
                start_date?: string | null;
                end_date?: string | null;
                start_local?: string | null;
                end_local?: string | null;
                quantity?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                resource_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AvailabilityResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateBlockInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AllocationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                allocation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AllocationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                allocation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateBlockInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AllocationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    release_block_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__release_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                allocation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ReleaseBlockInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AllocationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    block_history_api_v1_tenants__tenant_id__properties__property_id__bookings_blocks__allocation_id__history_get: {
        parameters: {
            query?: {
                limit?: number;
                after_occurred_at?: string | null;
                after_event_id?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                allocation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["AllocationHistoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_requests_api_v1_tenants__tenant_id__properties__property_id__bookings_requests_get: {
        parameters: {
            query?: {
                status?: components["schemas"]["RequestStatus"] | null;
                assignee_id?: string | null;
                after_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RequestPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateRequestInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RequestResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateRequestInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    assign_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__assign_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AssignRequestInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    close_request_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__close_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CloseRequestInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_operation_api_v1_tenants__tenant_id__properties__property_id__bookings_operations__operation_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                operation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationStatus"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    retry_operation_api_v1_tenants__tenant_id__properties__property_id__bookings_operations__operation_id__retry_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                operation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["RetryOperationInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationRetryAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_history_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__history_get: {
        parameters: {
            query?: {
                limit?: number;
                after_occurred_at?: string | null;
                after_event_id?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReservationHistoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    communication_status_api_v1_tenants__tenant_id__properties__property_id__bookings_communications__communication_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                communication_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommunicationStatus"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    prepare_communication_api_v1_tenants__tenant_id__properties__property_id__bookings_communications__communication_id__prepare_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                communication_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["PrepareCommunicationInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommunicationPreparationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    booking_communications_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__communications_get: {
        parameters: {
            query?: {
                after_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommunicationPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_communications_api_v1_tenants__tenant_id__properties__property_id__bookings_requests__request_id__communications_get: {
        parameters: {
            query?: {
                after_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                request_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommunicationPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    preview_booking_api_v1_tenants__tenant_id__properties__property_id__bookings_preview_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["BookingData"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["TermsPreview"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_bookings_api_v1_tenants__tenant_id__properties__property_id__bookings_get: {
        parameters: {
            query?: {
                status?: components["schemas"]["BookingStatus"] | null;
                contact_id?: string | null;
                reservation_request_id?: string | null;
                after_id?: string | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BookingPage"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_booking_api_v1_tenants__tenant_id__properties__property_id__bookings_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateBookingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["BookingResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    amend_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["AmendBookingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    confirm_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__confirm_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConfirmBookingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    cancel_booking_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__cancel_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CancelBookingInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["OperationAccepted"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    booking_items_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__items_get: {
        parameters: {
            query?: {
                after_revision?: number;
                after_line_number?: number;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ItemHistoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    booking_history_api_v1_tenants__tenant_id__properties__property_id__bookings__booking_id__history_get: {
        parameters: {
            query?: {
                limit?: number;
                after_occurred_at?: string | null;
                after_event_id?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                booking_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ReservationHistoryResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_rates_api_v1_tenants__tenant_id__properties__property_id__catalog_rates_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RateRuleResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateRateInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RateRuleResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates__rate_rule_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                rate_rule_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RateRuleResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates__rate_rule_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                rate_rule_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateRateInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["RateRuleResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_rate_api_v1_tenants__tenant_id__properties__property_id__catalog_rates__rate_rule_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                rate_rule_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_policies_api_v1_tenants__tenant_id__properties__property_id__catalog_policies_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogPolicyResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreatePolicyInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies__policy_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                policy_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies__policy_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                policy_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdatePolicyInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CatalogPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_policy_api_v1_tenants__tenant_id__properties__property_id__catalog_policies__policy_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                policy_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    price_api_v1_tenants__tenant_id__properties__property_id__catalog_price_get: {
        parameters: {
            query: {
                resource_type_id?: string | null;
                resource_id?: string | null;
                service_id?: string | null;
                on_date: string;
                price_unit: components["schemas"]["PriceUnit"];
                currency: string;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PriceLookupResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                resource_type_id?: string | null;
                resource_id?: string | null;
                service_id?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommercialMediaListResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    create_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["CreateCommercialMediaInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommercialMediaResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                media_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommercialMediaResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                media_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["UpdateCommercialMediaInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["CommercialMediaResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    archive_media_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__delete: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                media_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["VersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            204: {
                headers: {
                    [name: string]: unknown;
                };
                content?: never;
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_media_content_api_v1_tenants__tenant_id__properties__property_id__catalog_media__media_id__content_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
                media_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_profile_api_v1_tenants__tenant_id__properties__property_id__profile_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PropertyProfileResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    save_profile_api_v1_tenants__tenant_id__properties__property_id__profile_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                property_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SavePropertyProfileInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["PropertyProfileResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    assume_api_v1_tenants__tenant_id__conversations__conversation_id__assume_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ControlVersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    release_api_v1_tenants__tenant_id__conversations__conversation_id__release_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ControlVersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    transfer_api_v1_tenants__tenant_id__conversations__conversation_id__transfer_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["TransferInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    handoff_api_v1_tenants__tenant_id__conversations__conversation_id__handoff_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["HandoffInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HandoffResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    close_api_v1_tenants__tenant_id__conversations__conversation_id__close_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ControlVersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    reopen_api_v1_tenants__tenant_id__conversations__conversation_id__reopen_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ControlVersionInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    add_note_api_v1_tenants__tenant_id__conversations__conversation_id__notes_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["NoteInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            201: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_policy_api_v1_tenants__tenant_id__conversation_policy_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    update_policy_api_v1_tenants__tenant_id__conversation_policy_put: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["ConversationPolicyInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationPolicyResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_conversations_api_v1_tenants__tenant_id__conversations_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
                channel_id?: string | null;
                status?: components["schemas"]["ConversationStatus"] | null;
                mode?: components["schemas"]["ConversationMode"] | null;
                assigned_membership_id?: string | null;
                contact_id?: string | null;
                from?: string | null;
                until?: string | null;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_conversation_api_v1_tenants__tenant_id__conversations__conversation_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationDetailResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_messages_api_v1_tenants__tenant_id__conversations__conversation_id__messages_get: {
        parameters: {
            query?: {
                before_sequence?: number | null;
                limit?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessagePageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    send_text_api_v1_tenants__tenant_id__conversations__conversation_id__messages_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SendTextInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_events_api_v1_tenants__tenant_id__conversations__conversation_id__events_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ConversationEventResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_contacts_api_v1_tenants__tenant_id__contacts_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    get_contact_api_v1_tenants__tenant_id__contacts__contact_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                contact_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["ContactResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_notifications_api_v1_tenants__tenant_id__notifications_get: {
        parameters: {
            query?: {
                limit?: number;
                offset?: number;
            };
            header?: never;
            path: {
                tenant_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotificationResponse"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    mark_notification_read_api_v1_tenants__tenant_id__notifications__notification_id__read_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                notification_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["NotificationResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    upload_attachment_api_v1_tenants__tenant_id__conversations__conversation_id__messages_attachment_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "multipart/form-data": components["schemas"]["Body_upload_attachment_api_v1_tenants__tenant_id__conversations__conversation_id__messages_attachment_post"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    select_commercial_media_api_v1_tenants__tenant_id__conversations__conversation_id__messages_commercial_media_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
            };
            cookie?: never;
        };
        requestBody: {
            content: {
                "application/json": components["schemas"]["SelectCommercialMediaInput"];
            };
        };
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageResponse"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    list_attachments_api_v1_tenants__tenant_id__conversations__conversation_id__messages__message_id__attachments_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
                message_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageAttachmentMetadata"][];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    read_attachment_content_api_v1_tenants__tenant_id__conversations__conversation_id__messages__message_id__attachments__attachment_id__content_get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
                message_id: string;
                attachment_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    request_received_download_api_v1_tenants__tenant_id__conversations__conversation_id__messages__message_id__media__index__download_post: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                tenant_id: string;
                conversation_id: string;
                message_id: string;
                index: number;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            202: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["MessageAttachmentMetadata"];
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
    fetch_provider_media_media_twilio_attachments__attachment_id__get: {
        parameters: {
            query?: never;
            header?: never;
            path: {
                attachment_id: string;
            };
            cookie?: never;
        };
        requestBody?: never;
        responses: {
            /** @description Successful Response */
            200: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": unknown;
                };
            };
            /** @description Validation Error */
            422: {
                headers: {
                    [name: string]: unknown;
                };
                content: {
                    "application/json": components["schemas"]["HTTPValidationError"];
                };
            };
        };
    };
}
