import { ListBlueprintsMetadataParam, ListBlueprintsResponse200, ValidateBlueprintBodyParam, ValidateBlueprintResponse200, UpdateWorkspaceMemberBodyParam, UpdateWorkspaceMemberMetadataParam, TeamMember, RemoveWorkspaceMemberMetadataParam, RetrieveBlueprintMetadataParam, RetrieveBlueprintResponse200, UpdateBlueprintBodyParam, UpdateBlueprintMetadataParam, UpdateBlueprintResponse200, DisconnectBlueprintMetadataParam, ListBlueprintSyncsMetadataParam, ListBlueprintSyncsResponse200, ListDedicatedIpsMetadataParam, ListDedicatedIpsResponse200, DedicatedIppost, DedicatedIp, RetrieveDedicatedIpMetadataParam, DedicatedIppatch, UpdateDedicatedIpMetadataParam, DeleteDedicatedIpMetadataParam, ListDisksMetadataParam, ListDisksResponse200, AddDiskBodyParam, AddDiskResponse201, RetrieveDiskMetadataParam, RetrieveDiskResponse200, UpdateDiskBodyParam, UpdateDiskMetadataParam, UpdateDiskResponse200, DeleteDiskMetadataParam, ListSnapshotsMetadataParam, ListSnapshotsResponse201, SnapshotRestorePost, RestoreSnapshotMetadataParam, RestoreSnapshotResponse200, User, ListOwnersMetadataParam, ListOwnersResponse200, RetrieveOwnerMetadataParam, Owner, RetrieveOwnerMembersMetadataParam, TeamMembers, ListOwnerAuditLogsMetadataParam, ListOwnerAuditLogsResponse200, ListOrganizationAuditLogsMetadataParam, ListOrganizationAuditLogsResponse200, RetrieveOwnerNotificationSettingsMetadataParam, RetrieveOwnerNotificationSettingsResponse200, PatchOwnerNotificationSettingsBodyParam, PatchOwnerNotificationSettingsMetadataParam, PatchOwnerNotificationSettingsResponse200, ListNotificationOverridesMetadataParam, ListNotificationOverridesResponse200, RetrieveServiceNotificationOverridesMetadataParam, RetrieveServiceNotificationOverridesResponse200, PatchServiceNotificationOverridesBodyParam, PatchServiceNotificationOverridesMetadataParam, PatchServiceNotificationOverridesResponse200, ListRegistryCredentialsMetadataParam, ListRegistryCredentialsResponse200, CreateRegistryCredentialBodyParam, RegistryCredential, RetrieveRegistryCredentialMetadataParam, UpdateRegistryCredentialBodyParam, UpdateRegistryCredentialMetadataParam, DeleteRegistryCredentialMetadataParam, ListServicesMetadataParam, ServiceList, ServicePost, ServiceAndDeploy, RetrieveServiceMetadataParam, Service, ServicePatch, UpdateServiceMetadataParam, DeleteServiceMetadataParam, PurgeCacheMetadataParam, ListDeploysMetadataParam, DeployList, CreateDeployBodyParam, CreateDeployMetadataParam, Deploy, RetrieveDeployMetadataParam, CancelDeployMetadataParam, RollbackDeployBodyParam, RollbackDeployMetadataParam, GetEnvVarsForServiceMetadataParam, GetEnvVarsForServiceResponse200, UpdateEnvVarsForServiceBodyParam, UpdateEnvVarsForServiceMetadataParam, UpdateEnvVarsForServiceResponse200, RetrieveEnvVarMetadataParam, EnvVar, AddUpdateEnvVarInput, UpdateEnvVarMetadataParam, DeleteEnvVarMetadataParam, ListSecretFilesForServiceMetadataParam, ListSecretFilesForServiceResponse200, UpdateSecretFilesForServiceBodyParam, UpdateSecretFilesForServiceMetadataParam, UpdateSecretFilesForServiceResponse200, RetrieveSecretFileMetadataParam, SecretFile, AddOrUpdateSecretFileBodyParam, AddOrUpdateSecretFileMetadataParam, DeleteSecretFileMetadataParam, ListEventsMetadataParam, ListEventsResponse200, ListHeadersMetadataParam, ListHeadersResponse200, HeaderInput, AddHeadersMetadataParam, AddHeadersResponse201, UpdateHeadersBodyParam, UpdateHeadersMetadataParam, UpdateHeadersResponse200, DeleteHeaderMetadataParam, ListRoutesMetadataParam, ListRoutesResponse200, RoutePost, AddRouteMetadataParam, Route, PutRoutesBodyParam, PutRoutesMetadataParam, PutRoutesResponse200, RoutePatch, PatchRouteMetadataParam, PatchRouteResponse200, DeleteRouteMetadataParam, ListCustomDomainsMetadataParam, ListCustomDomainsResponse200, CreateCustomDomainBodyParam, CreateCustomDomainMetadataParam, CreateCustomDomainResponse201, RetrieveCustomDomainMetadataParam, CustomDomain, DeleteCustomDomainMetadataParam, RefreshCustomDomainMetadataParam, SuspendServiceMetadataParam, ResumeServiceMetadataParam, RestartServiceMetadataParam, ScaleServiceBodyParam, ScaleServiceMetadataParam, AutoscaleServiceBodyParam, AutoscaleServiceMetadataParam, AutoscaleServiceResponse200, DeleteAutoscalingConfigMetadataParam, PreviewInput, PreviewServiceMetadataParam, ListJobMetadataParam, ListJobResponse200, PostJobBodyParam, PostJobMetadataParam, PostJobResponse201, RetrieveJobMetadataParam, RetrieveJobResponse200, CancelJobMetadataParam, CancelJobResponse200, ListInstancesMetadataParam, ListInstancesResponse200, RetrieveServiceOutboundIpsMetadataParam, OutboundIps, RunCronJobMetadataParam, CronJobRun, CancelCronJobRunMetadataParam, RetrieveEventMetadataParam, RetrieveEventResponse200, ListLogsMetadataParam, ListLogsResponse200, SubscribeLogsMetadataParam, SubscribeLogsResponse101, ListLogsValuesMetadataParam, ListLogsValuesResponse200, GetOwnerLogStreamMetadataParam, GetOwnerLogStreamResponse200, UpdateOwnerLogStreamBodyParam, UpdateOwnerLogStreamMetadataParam, UpdateOwnerLogStreamResponse200, DeleteOwnerLogStreamMetadataParam, ListResourceLogStreamsMetadataParam, ListResourceLogStreamsResponse200, GetResourceLogStreamMetadataParam, GetResourceLogStreamResponse200, UpdateResourceLogStreamBodyParam, UpdateResourceLogStreamMetadataParam, UpdateResourceLogStreamResponse200, DeleteResourceLogStreamMetadataParam, GetOwnerMetricsStreamMetadataParam, GetOwnerMetricsStreamResponse200, UpsertOwnerMetricsStreamBodyParam, UpsertOwnerMetricsStreamMetadataParam, UpsertOwnerMetricsStreamResponse200, DeleteOwnerMetricsStreamMetadataParam, GetCpuMetadataParam, GetCpuResponse200, GetCpuLimitMetadataParam, GetCpuLimitResponse200, GetCpuTargetMetadataParam, GetCpuTargetResponse200, GetMemoryMetadataParam, GetMemoryResponse200, GetMemoryLimitMetadataParam, GetMemoryLimitResponse200, GetMemoryTargetMetadataParam, GetMemoryTargetResponse200, GetHttpRequestsMetadataParam, GetHttpRequestsResponse200, GetHttpLatencyMetadataParam, GetHttpLatencyResponse200, GetBandwidthMetadataParam, GetBandwidthResponse200, GetBandwidthSourcesMetadataParam, GetBandwidthSourcesResponse200, GetDiskUsageMetadataParam, GetDiskUsageResponse200, GetDiskCapacityMetadataParam, GetDiskCapacityResponse200, GetInstanceCountMetadataParam, GetInstanceCountResponse200, GetActiveConnectionsMetadataParam, GetActiveConnectionsResponse200, GetReplicationLagMetadataParam, GetReplicationLagResponse200, ListApplicationFilterValuesMetadataParam, ListApplicationFilterValuesResponse200, ListHttpFilterValuesMetadataParam, ListHttpFilterValuesResponse200, ListPathFilterValuesMetadataParam, ListPathFilterValuesResponse200, GetTaskRunsQueuedMetadataParam, GetTaskRunsQueuedResponse200, GetTaskRunsCompletedMetadataParam, GetTaskRunsCompletedResponse200, ListKeyValueMetadataParam, ListKeyValueResponse200, KeyValuePostInput, KeyValueDetail, RetrieveKeyValueMetadataParam, KeyValuePatchInput, UpdateKeyValueMetadataParam, DeleteKeyValueMetadataParam, RetrieveKeyValueConnectionInfoMetadataParam, KeyValueConnectionInfo, SuspendKeyValueMetadataParam, ResumeKeyValueMetadataParam, ListRedisMetadataParam, ListRedisResponse200, RedisPostInput, RedisDetail, RetrieveRedisMetadataParam, RedisPatchInput, UpdateRedisMetadataParam, DeleteRedisMetadataParam, RetrieveRedisConnectionInfoMetadataParam, RedisConnectionInfo, SuspendRedisMetadataParam, ResumeRedisMetadataParam, ListPostgresMetadataParam, ListPostgresResponse200, PostgresPostInput, PostgresDetail, RetrievePostgresMetadataParam, PostgresPatchInput, UpdatePostgresMetadataParam, DeletePostgresMetadataParam, RetrievePostgresConnectionInfoMetadataParam, PostgresConnectionInfo, RetrievePostgresRecoveryInfoMetadataParam, RetrievePostgresRecoveryInfoResponse200, RecoverPostgresBodyParam, RecoverPostgresMetadataParam, SuspendPostgresMetadataParam, ResumePostgresMetadataParam, RestartPostgresMetadataParam, FailoverPostgresMetadataParam, ListPostgresExportMetadataParam, ListPostgresExportResponse200, CreatePostgresExportMetadataParam, ListPostgresUsersMetadataParam, ListPostgresUsersResponse200, CreatePostgresUserBodyParam, CreatePostgresUserMetadataParam, DeletePostgresUserMetadataParam, ListPostgresProcessesMetadataParam, ListPostgresProcessesResponse200, ListPostgresTopQueriesMetadataParam, ListPostgresTopQueriesResponse200, ListPostgresSizesMetadataParam, ListPostgresSizesResponse200, ListPostgresTableScansMetadataParam, ListPostgresTableScansResponse200, ListProjectsMetadataParam, ListProjectsResponse200, ProjectPostInput, Project, RetrieveProjectMetadataParam, ProjectPatchInput, UpdateProjectMetadataParam, DeleteProjectMetadataParam, EnvironmentPostInput, Environment, ListEnvironmentsMetadataParam, ListEnvironmentsResponse200, RetrieveEnvironmentMetadataParam, EnvironmentPatchInput, UpdateEnvironmentMetadataParam, DeleteEnvironmentMetadataParam, EnvironmentResourcesPostInput, AddResourcesToEnvironmentMetadataParam, RemoveResourcesFromEnvironmentMetadataParam, ListEnvGroupsMetadataParam, ListEnvGroupsResponse200, EnvGroupPostInput, EnvGroup, RetrieveEnvGroupMetadataParam, EnvGroupPatchInput, UpdateEnvGroupMetadataParam, DeleteEnvGroupMetadataParam, LinkServiceToEnvGroupMetadataParam, UnlinkServiceFromEnvGroupMetadataParam, RetrieveEnvGroupEnvVarMetadataParam, UpdateEnvGroupEnvVarMetadataParam, DeleteEnvGroupEnvVarMetadataParam, RetrieveEnvGroupSecretFileMetadataParam, UpdateEnvGroupSecretFileBodyParam, UpdateEnvGroupSecretFileMetadataParam, DeleteEnvGroupSecretFileMetadataParam, ListMaintenanceMetadataParam, ListMaintenanceResponse200, RetrieveMaintenanceMetadataParam, RetrieveMaintenanceResponse200, UpdateMaintenanceBodyParam, UpdateMaintenanceMetadataParam, TriggerMaintenanceMetadataParam, CreateBuildSourceBodyParam, CreateBuildSourceResponse201, ListBuildSourcesMetadataParam, ListBuildSourcesResponse200, GetBuildSourceMetadataParam, GetBuildSourceResponse200, UpdateBuildSourceBodyParam, UpdateBuildSourceMetadataParam, UpdateBuildSourceResponse200, DeleteBuildSourceMetadataParam, ListBuildsInBuildSourceMetadataParam, ListBuildsInBuildSourceResponse200, TriggerBuildSourceBuildBodyParam, TriggerBuildSourceBuildMetadataParam, TriggerBuildSourceBuildResponse201, RetrieveBuildSourceBuildMetadataParam, RetrieveBuildSourceBuildResponse200, GetEnvVarsForBuildSourceMetadataParam, GetEnvVarsForBuildSourceResponse200, UpdateEnvVarsForBuildSourceBodyParam, UpdateEnvVarsForBuildSourceMetadataParam, UpdateEnvVarsForBuildSourceResponse200, RetrieveBuildSourceEnvVarMetadataParam, UpdateBuildSourceEnvVarMetadataParam, DeleteBuildSourceEnvVarMetadataParam, ListSecretFilesForBuildSourceMetadataParam, ListSecretFilesForBuildSourceResponse200, UpdateSecretFilesForBuildSourceBodyParam, UpdateSecretFilesForBuildSourceMetadataParam, UpdateSecretFilesForBuildSourceResponse200, RetrieveBuildSourceSecretFileMetadataParam, AddOrUpdateBuildSourceSecretFileBodyParam, AddOrUpdateBuildSourceSecretFileMetadataParam, DeleteBuildSourceSecretFileMetadataParam, LinkEnvGroupToBuildSourceMetadataParam, UnlinkEnvGroupFromBuildSourceMetadataParam, CreateWebhookBodyParam, CreateWebhookResponse201, ListWebhooksMetadataParam, ListWebhooksResponse200, RetrieveWebhookMetadataParam, RetrieveWebhookResponse200, UpdateWebhookBodyParam, UpdateWebhookMetadataParam, UpdateWebhookResponse200, DeleteWebhookMetadataParam, ListWebhookEventsMetadataParam, ListWebhookEventsResponse200, ListWorkflowsMetadataParam, ListWorkflowsResponse200, CreateWorkflowBodyParam, CreateWorkflowResponse201, GetWorkflowMetadataParam, GetWorkflowResponse200, UpdateWorkflowBodyParam, UpdateWorkflowMetadataParam, UpdateWorkflowResponse200, DeleteWorkflowMetadataParam, ListWorkflowVersionsMetadataParam, ListWorkflowVersionsResponse200, CreateWorkflowVersionBodyParam, GetWorkflowVersionMetadataParam, GetWorkflowVersionResponse200, ListTasksMetadataParam, ListTasksResponse200, GetTaskMetadataParam, GetTaskResponse200, ListTaskRunsMetadataParam, ListTaskRunsResponse200, CreateTaskBodyParam, CreateTaskResponse202, StreamTaskRunsEventsMetadataParam, StreamTaskRunsEventsResponse200, GetTaskRunMetadataParam, GetTaskRunResponse200, CancelTaskRunMetadataParam, ListFlowsMetadataParam, ListFlowsResponse200, GetFlowMetadataParam, GetFlowResponse200, ListFlowRunsMetadataParam, ListFlowRunsResponse200, StartFlowRunBodyParam, StartFlowRunResponse202, GetFlowRunMetadataParam, GetFlowRunResponse200, CancelFlowRunMetadataParam, ListFlowRunStepsMetadataParam, ListFlowRunStepsResponse200, GetFlowRunStepMetadataParam, GetFlowRunStepResponse200, GetFlowRunStepAttemptMetadataParam, GetFlowRunStepAttemptResponse200, CreateSandboxBodyParam, CreateSandboxResponse201, ListSandboxesMetadataParam, ListSandboxesResponse200, CreateSandboxGroupBodyParam, CreateSandboxGroupResponse201, ListSandboxGroupsMetadataParam, ListSandboxGroupsResponse200, RetrieveSandboxMetadataParam, RetrieveSandboxResponse200, ListSandboxExecutionsMetadataParam, ListSandboxExecutionsResponse200, RetrieveSandboxExecutionMetadataParam, RetrieveSandboxExecutionResponse200, TerminateSandboxMetadataParam, SuspendSandboxMetadataParam, CreateSandboxSnapshotBodyParam, CreateSandboxSnapshotMetadataParam, CreateSandboxSnapshotResponse202, RetrieveSandboxGroupMetadataParam, RetrieveSandboxGroupResponse200, UpdateSandboxGroupBodyParam, UpdateSandboxGroupMetadataParam, UpdateSandboxGroupResponse200, ListSandboxGroupCredentialsMetadataParam, ListSandboxGroupCredentialsResponse200, CreateSandboxGroupCredentialBodyParam, CreateSandboxGroupCredentialMetadataParam, CreateSandboxGroupCredentialResponse201, RetrieveSandboxGroupCredentialMetadataParam, RetrieveSandboxGroupCredentialResponse200, UpdateSandboxGroupCredentialBodyParam, UpdateSandboxGroupCredentialMetadataParam, UpdateSandboxGroupCredentialResponse200, DeleteSandboxGroupCredentialMetadataParam, ListSandboxGroupCredentialVersionsMetadataParam, ListSandboxGroupCredentialVersionsResponse200, RestoreSandboxGroupCredentialBodyParam, RestoreSandboxGroupCredentialMetadataParam, RestoreSandboxGroupCredentialResponse200, ListSandboxBuildsMetadataParam, ListSandboxBuildsResponse200, CreateSandboxBuildBodyParam, CreateSandboxBuildMetadataParam, CreateSandboxBuildResponse201, RetrieveSandboxBuildMetadataParam, RetrieveSandboxBuildResponse200, DeleteSandboxBuildMetadataParam, ListSandboxSnapshotsMetadataParam, ListSandboxSnapshotsResponse200, RetrieveSandboxSnapshotMetadataParam, RetrieveSandboxSnapshotResponse200, DeleteSandboxSnapshotMetadataParam, ConnectSandboxRunMetadataParam, ConnectSandboxRunResponse201, ConnectSandboxFilesMetadataParam, ConnectSandboxFilesResponse201 } from './types.js';
import { ConfigOptions, FetchResponse } from '@readme/api-core/types';
import APICore from '@readme/api-core';

declare class SDK {
    core: APICore;
    constructor();
    /**
     * Optionally configure various options that the SDK allows.
     *
     * @param config Object of supported SDK options and toggles.
     * @param config.timeout Override the default `fetch` request timeout of 30 seconds. This number
     * should be represented in milliseconds.
     */
    config(config: ConfigOptions): void;
    /**
     * If the API you're using requires authentication you can supply the required credentials
     * through this method and the library will magically determine how they should be used
     * within your API request.
     *
     * With the exception of OpenID and MutualTLS, it supports all forms of authentication
     * supported by the OpenAPI specification.
     *
     * @example <caption>HTTP Basic auth</caption>
     * sdk.auth('username', 'password');
     *
     * @example <caption>Bearer tokens (HTTP or OAuth 2)</caption>
     * sdk.auth('myBearerToken');
     *
     * @example <caption>API Keys</caption>
     * sdk.auth('myApiKey');
     *
     * @see {@link https://spec.openapis.org/oas/v3.0.3#fixed-fields-22}
     * @see {@link https://spec.openapis.org/oas/v3.1.0#fixed-fields-22}
     * @param values Your auth credentials for the API; can specify up to two strings or numbers.
     */
    auth(...values: string[] | number[]): this;
    /**
     * If the API you're using offers alternate server URLs, and server variables, you can tell
     * the SDK which one to use with this method. To use it you can supply either one of the
     * server URLs that are contained within the OpenAPI definition (along with any server
     * variables), or you can pass it a fully qualified URL to use (that may or may not exist
     * within the OpenAPI definition).
     *
     * @example <caption>Server URL with server variables</caption>
     * sdk.server('https://{region}.api.example.com/{basePath}', {
     *   name: 'eu',
     *   basePath: 'v14',
     * });
     *
     * @example <caption>Fully qualified server URL</caption>
     * sdk.server('https://eu.api.example.com/v14');
     *
     * @param url Server URL
     * @param variables An object of variables to replace into the server URL.
     */
    server(url: string, variables?: {}): void;
    /**
     * List Blueprints for the specified workspaces. If no workspaces are provided, returns all
     * Blueprints the API key has access to.
     *
     *
     * @summary List Blueprints
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listBlueprints(metadata?: ListBlueprintsMetadataParam): Promise<FetchResponse<200, ListBlueprintsResponse200>>;
    /**
     * Validate a `render.yaml` Blueprint file without creating or modifying any resources.
     * This endpoint checks the syntax and structure of the Blueprint, validates that all
     * required fields are present, and returns a plan indicating the resources that would be
     * created.
     *
     * Requests to this endpoint use `Content-Type: multipart/form-data`. The request body
     * (including the Blueprint file) cannot exceed 10MB in size.
     *
     *
     * @summary Validate Blueprint
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<413, types.Error> The request body exceeded the maximum allowed size.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    validateBlueprint(body: ValidateBlueprintBodyParam): Promise<FetchResponse<200, ValidateBlueprintResponse200>>;
    /**
     * Update the role of an existing workspace member.
     *
     *
     * @summary Update workspace member role
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateWorkspaceMember(body: UpdateWorkspaceMemberBodyParam, metadata: UpdateWorkspaceMemberMetadataParam): Promise<FetchResponse<200, TeamMember>>;
    /**
     * Remove a user from the specified workspace.
     *
     *
     * @summary Remove workspace member
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    removeWorkspaceMember(metadata: RemoveWorkspaceMemberMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the Blueprint with the provided ID.
     *
     *
     * @summary Retrieve Blueprint
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveBlueprint(metadata: RetrieveBlueprintMetadataParam): Promise<FetchResponse<200, RetrieveBlueprintResponse200>>;
    /**
     * Update the Blueprint with the provided ID.
     *
     *
     * @summary Update Blueprint
     * @throws FetchError<400, types.Error> The request contains invalid values (such as an empty branch or path),
     * branch updates are not available for the workspace, or the Blueprint file
     * could not be read and validated after changing the branch.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> The Blueprint was not found, or the Blueprint file could not be found
     * at the requested path when the branch is unchanged.
     *
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateBlueprint(body: UpdateBlueprintBodyParam, metadata: UpdateBlueprintMetadataParam): Promise<FetchResponse<200, UpdateBlueprintResponse200>>;
    /**
     * Disconnect the Blueprint with the provided ID.
     *
     * Disconnecting a Blueprint stops automatic resource syncing via the associated
     * `render.yaml` file. It does not _delete_ any services or other resources that were
     * managed by the blueprint.
     *
     *
     * @summary Disconnect Blueprint
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    disconnectBlueprint(metadata: DisconnectBlueprintMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List syncs for the Blueprint with the provided ID.
     * Syncs that are planned but not yet approved (in the `created` state) are not included.
     *
     *
     * @summary List Blueprint syncs
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listBlueprintSyncs(metadata: ListBlueprintSyncsMetadataParam): Promise<FetchResponse<200, ListBlueprintSyncsResponse200>>;
    /**
     * List dedicated IP sets for a workspace.
     *
     *
     * @summary List dedicated IPs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listDedicatedIps(metadata: ListDedicatedIpsMetadataParam): Promise<FetchResponse<200, ListDedicatedIpsResponse200>>;
    /**
     * Create a dedicated IP set. Provisioning an IP set is asynchronous. The response returns
     * immediately with `status: CREATING` and `ips: []`. When provisioning completes, status
     * changes to `RUNNING` and `ips` contains your assigned addresses.
     *
     * If `environmentIds` is omitted or empty, this IP set applies to all services in the
     * workspace in the selected region. Otherwise, it applies only to services in the listed
     * environments in that region.
     *
     *
     * @summary Create dedicated IP set
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<402, types.Error> You must enter payment information to perform this request.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createDedicatedIp(body: DedicatedIppost): Promise<FetchResponse<201, DedicatedIp>>;
    /**
     * Retrieve the dedicated IP set with the provided ID.
     *
     * @summary Retrieve dedicated IP set
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveDedicatedIp(metadata: RetrieveDedicatedIpMetadataParam): Promise<FetchResponse<200, DedicatedIp>>;
    /**
     * Update the dedicated IP set with the provided ID. All fields are optional. Omitted
     * fields are left unchanged. To switch from environment-scoped to workspace-scoped,
     * provide `environmentIds: []`.
     *
     *
     * @summary Update dedicated IP set
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateDedicatedIp(body: DedicatedIppatch, metadata: UpdateDedicatedIpMetadataParam): Promise<FetchResponse<200, DedicatedIp>>;
    /**
     * Delete the dedicated IP set with the provided ID.
     *
     *
     * @summary Delete dedicated IP set
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteDedicatedIp(metadata: DeleteDedicatedIpMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List persistent disks matching the provided filters. If no filters are provided, returns
     * all disks you have permissions to view.
     *
     *
     * @summary List disks
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listDisks(metadata?: ListDisksMetadataParam): Promise<FetchResponse<200, ListDisksResponse200>>;
    /**
     * Attach a persistent disk to a web service, private service, or background worker.
     *
     * The service must be redeployed for the disk to be attached.
     *
     *
     * @summary Add disk
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    addDisk(body: AddDiskBodyParam): Promise<FetchResponse<201, AddDiskResponse201>>;
    /**
     * Retrieve the persistent disk with the provided ID.
     *
     *
     * @summary Retrieve disk
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveDisk(metadata: RetrieveDiskMetadataParam): Promise<FetchResponse<200, RetrieveDiskResponse200>>;
    /**
     * Update the persistent disk with the provided ID.
     *
     * The disk's associated service must be deployed and active for updates to take effect.
     *
     * When resizing a disk, the new size must be greater than the current size.
     *
     *
     * @summary Update disk
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateDisk(body: UpdateDiskBodyParam, metadata: UpdateDiskMetadataParam): Promise<FetchResponse<200, UpdateDiskResponse200>>;
    /**
     * Delete a persistent disk attached to a service.
     *
     * **All data on the disk will be lost.** The disk's associated service will immediately
     * lose access to it.
     *
     *
     * @summary Delete disk
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteDisk(metadata: DeleteDiskMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List snapshots for the persistent disk with the provided ID. Each snapshot is a
     * point-in-time copy of the disk's data.
     *
     *
     * @summary List snapshots
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSnapshots(metadata: ListSnapshotsMetadataParam): Promise<FetchResponse<201, ListSnapshotsResponse201>>;
    /**
     * Restore a persistent disk to an available snapshot.
     *
     * **This operation is irreversible.** It will overwrite the current disk data. It might
     * also trigger a service deploy.
     *
     * Snapshot keys returned from the [List
     * snapshots](https://api-docs.render.com/reference/list-snapshots) endpoint expire after
     * 24 hours. If a snapshot key has expired, query the endpoint again for a new key.
     *
     *
     * @summary Restore snapshot
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    restoreSnapshot(body: SnapshotRestorePost, metadata: RestoreSnapshotMetadataParam): Promise<FetchResponse<200, RestoreSnapshotResponse200>>;
    /**
     * Retrieve the user associated with the provided API key.
     *
     *
     * @summary Get the authenticated user
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getUser(): Promise<FetchResponse<200, User>>;
    /**
     * List the workspaces that your API key has access to, optionally filtered by name or
     * owner email address.
     *
     *
     * @summary List workspaces
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listOwners(metadata?: ListOwnersMetadataParam): Promise<FetchResponse<200, ListOwnersResponse200>>;
    /**
     * Retrieve the workspace with the provided ID.
     *
     * Workspace IDs start with `tea-`. If you provide a user ID (starts with `own-`), this
     * endpoint returns the user's default workspace.
     *
     *
     * @summary Retrieve workspace
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveOwner(metadata: RetrieveOwnerMetadataParam): Promise<FetchResponse<200, Owner>>;
    /**
     * Retrieves the list of users belonging to the workspace with the provided ID.
     *
     *
     * @summary List workspace members
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveOwnerMembers(metadata: RetrieveOwnerMembersMetadataParam): Promise<FetchResponse<200, TeamMembers>>;
    /**
     * Retrieve audit logs for a specific workspace with optional filtering and pagination.
     *
     *
     * @summary List workspace audit logs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listOwnerAuditLogs(metadata: ListOwnerAuditLogsMetadataParam): Promise<FetchResponse<200, ListOwnerAuditLogsResponse200>>;
    /**
     * Retrieve audit logs for a specific organization with optional filtering and pagination.
     *
     *
     * @summary List organization audit logs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listOrganizationAuditLogs(metadata: ListOrganizationAuditLogsMetadataParam): Promise<FetchResponse<200, ListOrganizationAuditLogsResponse200>>;
    /**
     * Retrieve notification settings for the owner with the provided ID.
     *
     * Note that you provide an owner ID to this endpoint, not the ID for a particular
     * resource.
     *
     *
     * @summary Retrieve notification settings
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveOwnerNotificationSettings(metadata: RetrieveOwnerNotificationSettingsMetadataParam): Promise<FetchResponse<200, RetrieveOwnerNotificationSettingsResponse200>>;
    /**
     * Update notification settings for the owner with the provided ID.
     *
     *
     * @summary Update notification settings
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    patchOwnerNotificationSettings(body: PatchOwnerNotificationSettingsBodyParam, metadata: PatchOwnerNotificationSettingsMetadataParam): Promise<FetchResponse<200, PatchOwnerNotificationSettingsResponse200>>;
    /**
     * List notification overrides matching the provided filters. If no filters are provided,
     * returns all notification overrides for all workspaces the user belongs to.
     *
     *
     * @summary List notification overrides
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listNotificationOverrides(metadata?: ListNotificationOverridesMetadataParam): Promise<FetchResponse<200, ListNotificationOverridesResponse200>>;
    /**
     * Retrieve the notification override for the service with the provided ID.
     *
     * Note that you provide a service ID to this endpoint, not the ID for a particular
     * override.
     *
     *
     * @summary Retrieve notification override
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveServiceNotificationOverrides(metadata: RetrieveServiceNotificationOverridesMetadataParam): Promise<FetchResponse<200, RetrieveServiceNotificationOverridesResponse200>>;
    /**
     * Update the notification override for the service with the provided ID.
     *
     *
     * @summary Update notification override
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    patchServiceNotificationOverrides(body: PatchServiceNotificationOverridesBodyParam, metadata: PatchServiceNotificationOverridesMetadataParam): Promise<FetchResponse<200, PatchServiceNotificationOverridesResponse200>>;
    /**
     * List registry credentials matching the provided filters. If no filters are provided,
     * returns all registry credentials you have permissions to view.
     *
     *
     * @summary List registry credentials
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listRegistryCredentials(metadata?: ListRegistryCredentialsMetadataParam): Promise<FetchResponse<200, ListRegistryCredentialsResponse200>>;
    /**
     * Create a new registry credential.
     *
     * @summary Create registry credential
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<402, types.Error> You must enter payment information to perform this request.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createRegistryCredential(body: CreateRegistryCredentialBodyParam): Promise<FetchResponse<200, RegistryCredential>>;
    /**
     * Retrieve the registry credential with the provided ID.
     *
     * @summary Retrieve registry credential
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveRegistryCredential(metadata: RetrieveRegistryCredentialMetadataParam): Promise<FetchResponse<200, RegistryCredential>>;
    /**
     * Update the registry credential with the provided ID. Services that use this credential
     * must be redeployed to use updated values.
     *
     * @summary Update registry credential
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<402, types.Error> You must enter payment information to perform this request.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateRegistryCredential(body: UpdateRegistryCredentialBodyParam, metadata: UpdateRegistryCredentialMetadataParam): Promise<FetchResponse<200, RegistryCredential>>;
    /**
     * Delete the registry credential with the provided ID.
     *
     * @summary Delete registry credential
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteRegistryCredential(metadata: DeleteRegistryCredentialMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List services matching the provided filters. If no filters are provided, returns all
     * services you have permissions to view.
     *
     *
     * @summary List services
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listServices(metadata?: ListServicesMetadataParam): Promise<FetchResponse<200, ServiceList>>;
    /**
     * Creates a new Render service in the specified workspace with the specified
     * configuration.
     *
     * 400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed
     * Build Source in a different region than the service.
     *
     *
     * @summary Create service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<402, types.Error> You must enter payment information to perform this request.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createService(body: ServicePost): Promise<FetchResponse<201, ServiceAndDeploy>>;
    /**
     * Retrieve the service with the provided ID.
     *
     *
     * @summary Retrieve service
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveService(metadata: RetrieveServiceMetadataParam): Promise<FetchResponse<200, Service>>;
    /**
     * Update the service with the provided ID.
     *
     * 400 with `code: build_source_region_mismatch` if `buildSourceId` names a git-backed
     * Build Source in a different region than the service.
     *
     *
     * @summary Update service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<402, types.Error> You must enter payment information to perform this request.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateService(body: ServicePatch, metadata: UpdateServiceMetadataParam): Promise<FetchResponse<200, Service>>;
    /**
     * Delete the service with the provided ID.
     *
     *
     * @summary Delete service
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteService(metadata: DeleteServiceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Trigger cache purge for the web service if caching is enabled.
     *
     *
     * @summary Purge Web Service Cache
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    purgeCache(metadata: PurgeCacheMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List deploys matching the provided filters. If no filters are provided, all deploys for
     * the service are returned.
     *
     *
     * @summary List deploys
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listDeploys(metadata: ListDeploysMetadataParam): Promise<FetchResponse<200, DeployList>>;
    /**
     * Trigger a deploy for the service with the provided ID.
     *
     *
     * @summary Trigger deploy
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createDeploy(body: CreateDeployBodyParam, metadata: CreateDeployMetadataParam): Promise<FetchResponse<201, Deploy>>;
    /**
     * Retrieve the details of a particular deploy for a particular service.
     *
     *
     * @summary Retrieve deploy
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveDeploy(metadata: RetrieveDeployMetadataParam): Promise<FetchResponse<200, Deploy>>;
    /**
     * Cancel an in-progress deploy for a service.
     *
     * Not supported for cron jobs.
     *
     *
     * @summary Cancel deploy
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    cancelDeploy(metadata: CancelDeployMetadataParam): Promise<FetchResponse<200, Deploy>>;
    /**
     * Trigger a rollback to a previous deploy of the specified service.
     *
     * Triggering a rollback with this endpoint does not disable autodeploys for the service.
     * This means an autodeploy might restore changes you had intentionally rolled back.
     *
     * You can toggle autodeploys for your service with the [Update
     * service](https://api-docs.render.com/reference/update-service) endpoint or in the Render
     * Dashboard.
     *
     *
     * @summary Roll back deploy
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    rollbackDeploy(body: RollbackDeployBodyParam, metadata: RollbackDeployMetadataParam): Promise<FetchResponse<201, Deploy>>;
    /**
     * List all environment variables for the service with the provided ID.
     *
     *
     * @summary List environment variables
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getEnvVarsForService(metadata: GetEnvVarsForServiceMetadataParam): Promise<FetchResponse<200, GetEnvVarsForServiceResponse200>>;
    /**
     * Replace all environment variables for a service with the provided list of environment
     * variables.
     *
     * @summary Update environment variables
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvVarsForService(body: UpdateEnvVarsForServiceBodyParam, metadata: UpdateEnvVarsForServiceMetadataParam): Promise<FetchResponse<200, UpdateEnvVarsForServiceResponse200>>;
    /**
     * Retrieve a particular environment variable for a particular service.
     *
     * This only applies to environment variables set directly on the service, not to
     * environment variables in a linked environment group.
     *
     *
     * @summary Retrieve environment variable
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveEnvVar(metadata: RetrieveEnvVarMetadataParam): Promise<FetchResponse<200, EnvVar>>;
    /**
     * Add or update a particular environment variable for a particular service.
     *
     * This only applies to environment variables set directly on the service, not to
     * environment variables in a linked environment group.
     *
     *
     * @summary Add or update environment variable
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvVar(body: AddUpdateEnvVarInput, metadata: UpdateEnvVarMetadataParam): Promise<FetchResponse<200, EnvVar>>;
    /**
     * Delete a particular environment variable from a particular service.
     *
     * This only applies to environment variables set directly on the service, not to
     * environment variables in a linked environment group.
     *
     *
     * @summary Delete environment variable
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteEnvVar(metadata: DeleteEnvVarMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List all secret files for the service with the provided ID.
     *
     *
     * @summary List secret files
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSecretFilesForService(metadata: ListSecretFilesForServiceMetadataParam): Promise<FetchResponse<200, ListSecretFilesForServiceResponse200>>;
    /**
     * Replace all secret files for a service with the provided list of secret files.
     *
     * **Any of the service's existing secret files not included in this request will be
     * deleted.**
     *
     * This only applies to secret files set directly on the service, not to secret files in a
     * linked environment group.
     *
     *
     * @summary Update secret files
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateSecretFilesForService(body: UpdateSecretFilesForServiceBodyParam, metadata: UpdateSecretFilesForServiceMetadataParam): Promise<FetchResponse<200, UpdateSecretFilesForServiceResponse200>>;
    /**
     * Retrieve a particular secret file for a particular service.
     *
     * This only applies to secret files set directly on the service, not to secret files in a
     * linked environment group.
     *
     *
     * @summary Retrieve secret file
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSecretFile(metadata: RetrieveSecretFileMetadataParam): Promise<FetchResponse<200, SecretFile>>;
    /**
     * Add or update a particular secret file for a particular service.
     *
     * This only applies to secret files set directly on the service, not to secret files in a
     * linked environment group.
     *
     *
     * @summary Add or update secret file
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    addOrUpdateSecretFile(body: AddOrUpdateSecretFileBodyParam, metadata: AddOrUpdateSecretFileMetadataParam): Promise<FetchResponse<201, SecretFile>>;
    /**
     * Delete a particular secret file from a particular service.
     *
     * This only applies to secret files set directly on the service, not to secret files in a
     * linked environment group.
     *
     *
     * @summary Delete secret file
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteSecretFile(metadata: DeleteSecretFileMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List recent events that occurred for the service with the provided ID.
     *
     * @summary List events
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listEvents(metadata: ListEventsMetadataParam): Promise<FetchResponse<200, ListEventsResponse200>>;
    /**
     * List a particular service's response header rules that match the provided filters. If no
     * filters are provided, all rules for the service are returned.
     *
     *
     * @summary List header rules
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listHeaders(metadata: ListHeadersMetadataParam): Promise<FetchResponse<200, ListHeadersResponse200>>;
    /**
     * Add a response header rule to the service with the provided ID.
     *
     *
     * @summary Add header rule
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    addHeaders(body: HeaderInput, metadata: AddHeadersMetadataParam): Promise<FetchResponse<201, AddHeadersResponse201>>;
    /**
     * Replace all header rules for a particular service with the provided list.
     *
     * **This deletes all existing header rules for the service that aren't included in the
     * request.**
     *
     *
     * @summary Replace header rules
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateHeaders(body: UpdateHeadersBodyParam, metadata: UpdateHeadersMetadataParam): Promise<FetchResponse<200, UpdateHeadersResponse200>>;
    /**
     * Delete a particular response header rule for a particular service.
     *
     *
     * @summary Delete header rule
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteHeader(metadata: DeleteHeaderMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List a particular service's redirect/rewrite rules that match the provided filters. If
     * no filters are provided, all rules for the service are returned.
     *
     *
     * @summary List redirect/rewrite rules
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listRoutes(metadata: ListRoutesMetadataParam): Promise<FetchResponse<200, ListRoutesResponse200>>;
    /**
     * Add redirect/rewrite rules to the service with the provided ID.
     *
     *
     * @summary Add redirect/rewrite rules
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    addRoute(body: RoutePost, metadata: AddRouteMetadataParam): Promise<FetchResponse<201, Route>>;
    /**
     * Replace all redirect/rewrite rules for a particular service with the provided list.
     *
     * **This deletes all existing redirect/rewrite rules for the service that aren't included
     * in the request.**
     *
     * Rule priority is assigned according to list order (the first rule in the list has the
     * highest priority).
     *
     *
     * @summary Update redirect/rewrite rules
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    putRoutes(body: PutRoutesBodyParam, metadata: PutRoutesMetadataParam): Promise<FetchResponse<200, PutRoutesResponse200>>;
    /**
     * Update the priority for a particular redirect/rewrite rule.
     *
     * To apply redirect/rewrite rules to an incoming request, Render starts from the rule with
     * priority `0` and applies the first encountered rule that matches the request's path (if
     * any).
     *
     * Render increments the priority of other rules by `1` as necessary to make space for the
     * updated rule.
     *
     *
     * @summary Update redirect/rewrite rule priority
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    patchRoute(body: RoutePatch, metadata: PatchRouteMetadataParam): Promise<FetchResponse<200, PatchRouteResponse200>>;
    /**
     * Delete a particular redirect/rewrite rule for a particular service.
     *
     *
     * @summary Delete redirect/rewrite rule
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteRoute(metadata: DeleteRouteMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List a particular service's custom domains that match the provided filters. If no
     * filters are provided, all custom domains for the service are returned.
     *
     *
     * @summary List custom domains
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listCustomDomains(metadata: ListCustomDomainsMetadataParam): Promise<FetchResponse<200, ListCustomDomainsResponse200>>;
    /**
     * Add a custom domain to the service with the provided ID.
     *
     *
     * @summary Add custom domain
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<402, types.Error> You must enter payment information to perform this request.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createCustomDomain(body: CreateCustomDomainBodyParam, metadata: CreateCustomDomainMetadataParam): Promise<FetchResponse<201, CreateCustomDomainResponse201>>;
    /**
     * Retrieve a particular custom domain for a particular service.
     *
     *
     * @summary Retrieve custom domain
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveCustomDomain(metadata: RetrieveCustomDomainMetadataParam): Promise<FetchResponse<200, CustomDomain>>;
    /**
     * Delete a custom domain for a service given the service id and custom domain id or name.
     *
     *
     * @summary Delete custom domain
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteCustomDomain(metadata: DeleteCustomDomainMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Verify the DNS configuration for a custom domain.
     *
     *
     * @summary Verify DNS configuration
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    refreshCustomDomain(metadata: RefreshCustomDomainMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Suspend the service with the provided ID.
     *
     *
     * @summary Suspend service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    suspendService(metadata: SuspendServiceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Resume the service with the provided ID (if it's currently suspended).
     *
     *
     * @summary Resume service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    resumeService(metadata: ResumeServiceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Restart the service with the provided ID.
     *
     * Not supported for cron jobs.
     *
     *
     * @summary Restart service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    restartService(metadata: RestartServiceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * [Scale](https://render.com/docs/scaling#manual-scaling) the service with the provided ID
     * to a fixed number of instances.
     *
     * Render ignores this value as long as autoscaling is enabled for the service.
     *
     *
     * @summary Scale instance count
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    scaleService(body: ScaleServiceBodyParam, metadata: ScaleServiceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Update the [autoscaling](https://render.com/docs/scaling#autoscaling) config for the
     * service with the provided ID.
     *
     *
     * @summary Update autoscaling config
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    autoscaleService(body: AutoscaleServiceBodyParam, metadata: AutoscaleServiceMetadataParam): Promise<FetchResponse<200, AutoscaleServiceResponse200>>;
    /**
     * Delete the autoscaling config for a service given the service id.
     *
     *
     * @summary Delete autoscaling config
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteAutoscalingConfig(metadata: DeleteAutoscalingConfigMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a preview instance for an image-backed service. The preview uses the settings of
     * the base service (referenced by `serviceId`), except settings overridden via provided
     * parameters.
     *
     * View all active previews from your service's Previews tab in the Render Dashboard.
     *
     * Note that you can't create previews for Git-backed services using the Render API.
     *
     *
     * @summary Create service preview (image-backed)
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    previewService(body: PreviewInput, metadata: PreviewServiceMetadataParam): Promise<FetchResponse<200, ServiceAndDeploy>>;
    /**
     * List jobs for the provided service that match the provided filters. If no filters are
     * provided, all jobs for the service are returned.
     *
     *
     * @summary List jobs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listJob(metadata: ListJobMetadataParam): Promise<FetchResponse<200, ListJobResponse200>>;
    /**
     * Create a one-off job using the provided service. For details, see [One-Off
     * Jobs](https://render.com/docs/one-off-jobs).
     *
     *
     * @summary Create job
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    postJob(body: PostJobBodyParam, metadata: PostJobMetadataParam): Promise<FetchResponse<201, PostJobResponse201>>;
    /**
     * Retrieve the details of a particular one-off job for a particular service.
     *
     *
     * @summary Retrieve job
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveJob(metadata: RetrieveJobMetadataParam): Promise<FetchResponse<200, RetrieveJobResponse200>>;
    /**
     * Cancel a particular one-off job for a particular service.
     *
     *
     * @summary Cancel running job
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    cancelJob(metadata: CancelJobMetadataParam): Promise<FetchResponse<200, CancelJobResponse200>>;
    /**
     * List instances for the provided service.
     *
     * @summary List instances
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listInstances(metadata: ListInstancesMetadataParam): Promise<FetchResponse<200, ListInstancesResponse200>>;
    /**
     * Retrieve the IP addresses the service's outbound traffic originates from.
     *
     * A service uses either a dedicated IP set that applies to it, or the shared Render IPs
     * for its region.
     *
     *
     * @summary Retrieve service outbound IPs
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveServiceOutboundIps(metadata: RetrieveServiceOutboundIpsMetadataParam): Promise<FetchResponse<200, OutboundIps>>;
    /**
     * Trigger a run for a cron job and cancel any active runs.
     *
     * @summary Trigger cron job run
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    runCronJob(metadata: RunCronJobMetadataParam): Promise<FetchResponse<200, CronJobRun>>;
    /**
     * Cancel a currently running cron job.
     *
     * @summary Cancel running cron job
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    cancelCronJobRun(metadata: CancelCronJobRunMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the details of a particular event
     *
     *
     * @summary Retrieve event
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveEvent(metadata: RetrieveEventMetadataParam): Promise<FetchResponse<200, RetrieveEventResponse200>>;
    /**
     * List logs matching the provided filters. Logs are paginated by start and end timestamps.
     * There are more logs to fetch if `hasMore` is true in the response. Provide the
     * `nextStartTime`
     * and `nextEndTime` timestamps as the `startTime` and `endTime` query parameters to fetch
     * the next page of logs.
     *
     * You can query for logs across multiple resources, but all resources must be in the same
     * region and belong to the same owner.
     *
     *
     * @summary List logs
     * @throws FetchError<400, types.Error> Bad request. The error body's optional `code` field identifies
     * specific failures that clients can handle machine-readably.
     *
     * Error codes:
     * - `multiple_regions`: the project's or environment's resources
     *   are in more than one region; provide `region` to query one
     * - `too_many_resources`: the project or environment has more
     *   resources than a single query supports; provide `resource`
     *   to narrow the query
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listLogs(metadata: ListLogsMetadataParam): Promise<FetchResponse<200, ListLogsResponse200>>;
    /**
     * Open a websocket connection to subscribe to logs matching the provided filters. Logs are
     * streamed in real-time as they are generated.
     *
     * You can query for logs across multiple resources, but all resources must be in the same
     * region and belong to the same owner.
     *
     *
     * @summary Subscribe to new logs
     * @throws FetchError<400, types.Error> Bad request. The error body's optional `code` field identifies
     * specific failures that clients can handle machine-readably.
     *
     * Error codes:
     * - `multiple_regions`: the project's or environment's resources
     *   are in more than one region; provide `region` to query one
     * - `too_many_resources`: the project or environment has more
     *   resources than a single query supports; provide `resource`
     *   to narrow the query
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    subscribeLogs(metadata: SubscribeLogsMetadataParam): Promise<FetchResponse<101, SubscribeLogsResponse101>>;
    /**
     * List all values for a given log label in the logs matching the provided filters.
     *
     * @summary List log label values
     * @throws FetchError<400, types.Error> Bad request. The error body's optional `code` field identifies
     * specific failures that clients can handle machine-readably.
     *
     * Error codes:
     * - `multiple_regions`: the project's or environment's resources
     *   are in more than one region; provide `region` to query one
     * - `too_many_resources`: the project or environment has more
     *   resources than a single query supports; provide `resource`
     *   to narrow the query
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listLogsValues(metadata: ListLogsValuesMetadataParam): Promise<FetchResponse<200, ListLogsValuesResponse200>>;
    /**
     * Returns log stream information for the specified workspace.
     *
     * @summary Retrieve log stream
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getOwnerLogStream(metadata: GetOwnerLogStreamMetadataParam): Promise<FetchResponse<200, GetOwnerLogStreamResponse200>>;
    /**
     * Updates log stream information for the specified workspace. All logs for resources owned
     * by this workspace will be sent to this log stream unless overridden by individual
     * resources.
     *
     * @summary Update log stream
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateOwnerLogStream(body: UpdateOwnerLogStreamBodyParam, metadata: UpdateOwnerLogStreamMetadataParam): Promise<FetchResponse<200, UpdateOwnerLogStreamResponse200>>;
    /**
     * Removes the log stream for the specified workspace.
     *
     * @summary Delete log stream
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteOwnerLogStream(metadata: DeleteOwnerLogStreamMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Lists log stream overrides for the provided workspace that match the provided filters.
     * These overrides take precedence over the workspace's default log stream.
     *
     * @summary List log stream overrides
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listResourceLogStreams(metadata?: ListResourceLogStreamsMetadataParam): Promise<FetchResponse<200, ListResourceLogStreamsResponse200>>;
    /**
     * Returns log stream override information for the specified resource. A log stream
     * override takes precedence over a workspace's default log stream.
     *
     * @summary Retrieve log stream override
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getResourceLogStream(metadata: GetResourceLogStreamMetadataParam): Promise<FetchResponse<200, GetResourceLogStreamResponse200>>;
    /**
     * Updates log stream override information for the specified resource. A log stream
     * override takes precedence over a workspace's default log stream.
     *
     * @summary Update log stream override
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateResourceLogStream(body: UpdateResourceLogStreamBodyParam, metadata: UpdateResourceLogStreamMetadataParam): Promise<FetchResponse<200, UpdateResourceLogStreamResponse200>>;
    /**
     * Removes the log stream override for the specified resource. After deletion, the resource
     * will use the workspace's default log stream setting.
     *
     * @summary Delete log stream override
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteResourceLogStream(metadata: DeleteResourceLogStreamMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Returns metrics stream information for the specified workspace.
     *
     * @summary Retrieve metrics stream
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getOwnerMetricsStream(metadata: GetOwnerMetricsStreamMetadataParam): Promise<FetchResponse<200, GetOwnerMetricsStreamResponse200>>;
    /**
     * Creates or updates the metrics stream for the specified workspace.
     *
     * @summary Create or update metrics stream
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    upsertOwnerMetricsStream(body: UpsertOwnerMetricsStreamBodyParam, metadata: UpsertOwnerMetricsStreamMetadataParam): Promise<FetchResponse<200, UpsertOwnerMetricsStreamResponse200>>;
    /**
     * Deletes the metrics stream for the specified workspace.
     *
     * @summary Delete metrics stream
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    deleteOwnerMetricsStream(metadata: DeleteOwnerMetricsStreamMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Get CPU usage for one or more resources.
     *
     *
     * @summary Get CPU usage
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getCpu(metadata?: GetCpuMetadataParam): Promise<FetchResponse<200, GetCpuResponse200>>;
    /**
     * Get the CPU limit for one or more resources.
     *
     *
     * @summary Get CPU limit
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getCpuLimit(metadata?: GetCpuLimitMetadataParam): Promise<FetchResponse<200, GetCpuLimitResponse200>>;
    /**
     * Get CPU target for one or more resources.
     *
     *
     * @summary Get CPU target
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getCpuTarget(metadata?: GetCpuTargetMetadataParam): Promise<FetchResponse<200, GetCpuTargetResponse200>>;
    /**
     * Get memory usage for one or more resources.
     *
     *
     * @summary Get memory usage
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getMemory(metadata?: GetMemoryMetadataParam): Promise<FetchResponse<200, GetMemoryResponse200>>;
    /**
     * Get the memory limit for one or more resources.
     *
     *
     * @summary Get memory limit
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getMemoryLimit(metadata?: GetMemoryLimitMetadataParam): Promise<FetchResponse<200, GetMemoryLimitResponse200>>;
    /**
     * Get memory target for one or more resources.
     *
     *
     * @summary Get memory target
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getMemoryTarget(metadata?: GetMemoryTargetMetadataParam): Promise<FetchResponse<200, GetMemoryTargetResponse200>>;
    /**
     * Get the HTTP request count for one or more resources.
     *
     *
     * @summary Get HTTP request count
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getHttpRequests(metadata?: GetHttpRequestsMetadataParam): Promise<FetchResponse<200, GetHttpRequestsResponse200>>;
    /**
     * Get HTTP latency metrics for one or more resources.
     *
     *
     * @summary Get HTTP latency
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getHttpLatency(metadata?: GetHttpLatencyMetadataParam): Promise<FetchResponse<200, GetHttpLatencyResponse200>>;
    /**
     * Get bandwidth usage for one or more resources.
     *
     *
     * @summary Get bandwidth usage
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getBandwidth(metadata?: GetBandwidthMetadataParam): Promise<FetchResponse<200, GetBandwidthResponse200>>;
    /**
     * Get bandwidth usage for one or more resources broken down by traffic source (HTTP,
     * WebSocket, NAT, PrivateLink).
     *
     * Returns hourly data points with traffic source breakdown. Traffic source data is
     * available from March 9, 2025 onwards.
     * Queries for earlier dates will return a 400 Bad Request error.
     *
     *
     * @summary Get bandwidth usage breakdown by traffic source
     * @throws FetchError<400, types.Error> Bad request, such as a time range that predates traffic source
     * data availability. The error body's optional `code` field
     * identifies specific failures that clients can handle
     * machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the query requests more resources than
     *   the breakdown supports (maximum 30), whether they are named
     *   with `resource` or come from a `project` or `environment`
     *   filter
     * - `multiple_regions`: the queried resources span more than one
     *   region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getBandwidthSources(metadata?: GetBandwidthSourcesMetadataParam): Promise<FetchResponse<200, GetBandwidthSourcesResponse200>>;
    /**
     * Get persistent disk usage for one or more resources.
     *
     *
     * @summary Get disk usage
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getDiskUsage(metadata?: GetDiskUsageMetadataParam): Promise<FetchResponse<200, GetDiskUsageResponse200>>;
    /**
     * Get persistent disk capacity for one or more resources.
     *
     *
     * @summary Get disk capacity
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getDiskCapacity(metadata?: GetDiskCapacityMetadataParam): Promise<FetchResponse<200, GetDiskCapacityResponse200>>;
    /**
     * Get the instance count for one or more resources.
     *
     *
     * @summary Get instance count
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getInstanceCount(metadata?: GetInstanceCountMetadataParam): Promise<FetchResponse<200, GetInstanceCountResponse200>>;
    /**
     * Get the number of active connections for one or more Postgres databases or Redis
     * instances.
     *
     *
     * @summary Get active connection count
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getActiveConnections(metadata?: GetActiveConnectionsMetadataParam): Promise<FetchResponse<200, GetActiveConnectionsResponse200>>;
    /**
     * Get seconds of replica lag of a Postgres replica.
     *
     *
     * @summary Get replica lag
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getReplicationLag(metadata?: GetReplicationLagMetadataParam): Promise<FetchResponse<200, GetReplicationLagResponse200>>;
    /**
     * List instance values to filter by for one or more resources.
     *
     *
     * @summary List queryable instance values
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    listApplicationFilterValues(metadata?: ListApplicationFilterValuesMetadataParam): Promise<FetchResponse<200, ListApplicationFilterValuesResponse200>>;
    /**
     * List status codes and host values to filter by for one or more resources.
     *
     *
     * @summary List queryable status codes and host values
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    listHttpFilterValues(metadata?: ListHttpFilterValuesMetadataParam): Promise<FetchResponse<200, ListHttpFilterValuesResponse200>>;
    /**
     * The path suggestions are based on the most recent 5000 log lines as filtered by the
     * provided filters
     *
     * @summary List queryable paths
     * @throws FetchError<400, types.Error> The request could not be understood by the server. The error body's
     * optional `code` field identifies specific failures that clients can
     * handle machine-readably.
     *
     * Error codes:
     * - `too_many_resources`: the project or environment named by the
     *   `project` or `environment` filter contains more resources than a
     *   single query supports (maximum 50)
     * - `multiple_regions`: the queried resources span more than one region
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    listPathFilterValues(metadata?: ListPathFilterValuesMetadataParam): Promise<FetchResponse<200, ListPathFilterValuesResponse200>>;
    /**
     * Get the total number of task runs queued for one or more tasks.
     *
     *
     * @summary Get task runs queued count
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getTaskRunsQueued(metadata?: GetTaskRunsQueuedMetadataParam): Promise<FetchResponse<200, GetTaskRunsQueuedResponse200>>;
    /**
     * Get the total number of task runs completed for one or more tasks. Optionally filter by
     * state (succeeded/failed) or aggregate by state.
     *
     *
     * @summary Get task runs completed count
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getTaskRunsCompleted(metadata?: GetTaskRunsCompletedMetadataParam): Promise<FetchResponse<200, GetTaskRunsCompletedResponse200>>;
    /**
     * List Key Value instances matching the provided filters. If no filters are provided, all
     * Key Value instances are returned.
     *
     *
     * @summary List Key Value instances
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listKeyValue(metadata?: ListKeyValueMetadataParam): Promise<FetchResponse<200, ListKeyValueResponse200>>;
    /**
     * Create a new Key Value instance.
     *
     *
     * @summary Create Key Value instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createKeyValue(body: KeyValuePostInput): Promise<FetchResponse<201, KeyValueDetail>>;
    /**
     * Retrieve a Key Value instance by ID.
     *
     *
     * @summary Retrieve Key Value instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveKeyValue(metadata: RetrieveKeyValueMetadataParam): Promise<FetchResponse<200, KeyValueDetail>>;
    /**
     * Update a Key Value instance by ID. Note that changing your plan, max memory policy, or
     * persistence mode will restart your Key Value instance.
     *
     *
     * @summary Update Key Value instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateKeyValue(body: KeyValuePatchInput, metadata: UpdateKeyValueMetadataParam): Promise<FetchResponse<200, KeyValueDetail>>;
    /**
     * Delete a Key Value instance by ID.
     *
     *
     * @summary Delete Key Value instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteKeyValue(metadata: DeleteKeyValueMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve connection info for a Key Value instance by ID. Connection info includes
     * sensitive information.
     *
     *
     * @summary Retrieve Key Value connection info
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveKeyValueConnectionInfo(metadata: RetrieveKeyValueConnectionInfoMetadataParam): Promise<FetchResponse<200, KeyValueConnectionInfo>>;
    /**
     * Suspend a Key Value instance by ID.
     *
     *
     * @summary Suspend Key Value instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    suspendKeyValue(metadata: SuspendKeyValueMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Resume a Key Value instance by ID.
     *
     *
     * @summary Resume Key Value instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    resumeKeyValue(metadata: ResumeKeyValueMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List Redis instances matching the provided filters. If no filters are provided, all
     * Redis instances are returned.
     * This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary List Redis instances
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listRedis(metadata?: ListRedisMetadataParam): Promise<FetchResponse<200, ListRedisResponse200>>;
    /**
     * Create a new Redis instance. This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Create Redis instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createRedis(body: RedisPostInput): Promise<FetchResponse<201, RedisDetail>>;
    /**
     * Retrieve a Redis instance by ID. This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Retrieve Redis instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveRedis(metadata: RetrieveRedisMetadataParam): Promise<FetchResponse<200, RedisDetail>>;
    /**
     * Update a Redis instance by ID. This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Update Redis instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateRedis(body: RedisPatchInput, metadata: UpdateRedisMetadataParam): Promise<FetchResponse<200, RedisDetail>>;
    /**
     * Delete a Redis instance by ID. This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Delete Redis instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteRedis(metadata: DeleteRedisMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve connection info for a Redis instance by ID. Connection info includes sensitive
     * information.
     * This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Retrieve Redis connection info
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveRedisConnectionInfo(metadata: RetrieveRedisConnectionInfoMetadataParam): Promise<FetchResponse<200, RedisConnectionInfo>>;
    /**
     * Suspend a Redis instance by ID. This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Suspend Redis instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    suspendRedis(metadata: SuspendRedisMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Resume a Redis instance by ID. This API is deprecated in favor of the Key Value API.
     *
     *
     * @summary Resume Redis instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    resumeRedis(metadata: ResumeRedisMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List Postgres instances matching the provided filters. If no filters are provided, all
     * Postgres instances are returned.
     *
     *
     * @summary List Postgres instances
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgres(metadata?: ListPostgresMetadataParam): Promise<FetchResponse<200, ListPostgresResponse200>>;
    /**
     * Create a new Postgres instance.
     *
     *
     * @summary Create Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createPostgres(body: PostgresPostInput): Promise<FetchResponse<201, PostgresDetail>>;
    /**
     * Retrieve a Postgres instance by ID.
     *
     *
     * @summary Retrieve Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrievePostgres(metadata: RetrievePostgresMetadataParam): Promise<FetchResponse<200, PostgresDetail>>;
    /**
     * Update a Postgres instance by ID.
     *
     *
     * @summary Update Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updatePostgres(body: PostgresPatchInput, metadata: UpdatePostgresMetadataParam): Promise<FetchResponse<200, PostgresDetail>>;
    /**
     * Delete a Postgres instance by ID. This operation is irreversible, and
     * all data will be lost.
     *
     *
     * @summary Delete Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deletePostgres(metadata: DeletePostgresMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve connection info for a Postgres instance by ID. Connection info includes
     * sensitive information.
     *
     *
     * @summary Retrieve Postgres connection info
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrievePostgresConnectionInfo(metadata: RetrievePostgresConnectionInfoMetadataParam): Promise<FetchResponse<200, PostgresConnectionInfo>>;
    /**
     * Retrieve information on the availability of Postgres point-in-time recovery for a
     * Postgres instance by ID.
     *
     *
     * @summary Retrieve point-in-time recovery status
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrievePostgresRecoveryInfo(metadata: RetrievePostgresRecoveryInfoMetadataParam): Promise<FetchResponse<200, RetrievePostgresRecoveryInfoResponse200>>;
    /**
     * Trigger [point-in-time recovery](https://render.com/docs/postgresql-backups) on the
     * Postgres instance with the provided ID.
     *
     *
     * @summary Trigger point-in-time recovery
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    recoverPostgres(body: RecoverPostgresBodyParam, metadata: RecoverPostgresMetadataParam): Promise<FetchResponse<200, PostgresDetail>>;
    /**
     * Suspend a Postgres instance by ID.
     *
     *
     * @summary Suspend Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    suspendPostgres(metadata: SuspendPostgresMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Resume a Postgres instance by ID.
     *
     *
     * @summary Resume Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    resumePostgres(metadata: ResumePostgresMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Restart a Postgres instance by ID.
     *
     *
     * @summary Restart Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    restartPostgres(metadata: RestartPostgresMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Failover a [highly available
     * Postgres](https://render.com/docs/postgresql-high-availability) instance.
     *
     *
     * @summary Failover Postgres instance
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    failoverPostgres(metadata: FailoverPostgresMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List [exports](https://render.com/docs/postgresql-backups#logical-backups) for a
     * Postgres instance by ID. Returns a URL to download the export.
     *
     *
     * @summary List Postgres exports
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgresExport(metadata: ListPostgresExportMetadataParam): Promise<FetchResponse<200, ListPostgresExportResponse200>>;
    /**
     * Create an [export](https://render.com/docs/postgresql-backups#logical-backups) of a
     * Postgres instance by ID.
     *
     *
     * @summary Create Postgres export
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createPostgresExport(metadata: CreatePostgresExportMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List PostgreSQL users for the Render Postgres instance with the provided ID.
     *
     *
     * @summary List PostgreSQL Users
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgresUsers(metadata: ListPostgresUsersMetadataParam): Promise<FetchResponse<200, ListPostgresUsersResponse200>>;
    /**
     * Create a new PostgreSQL user for the Render Postgres instance with the provided ID. This
     * becomes the database's new "default" user.
     *
     *
     * @summary Create PostgreSQL User
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createPostgresUser(body: CreatePostgresUserBodyParam, metadata: CreatePostgresUserMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Delete a PostgreSQL user from the Render Postgres instance with the provided ID.
     *
     *
     * @summary Delete PostgreSQL User
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deletePostgresUser(metadata: DeletePostgresUserMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List currently running queries (from `pg_stat_activity`) on a Postgres instance by ID.
     *
     *
     * @summary List live queries
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgresProcesses(metadata: ListPostgresProcessesMetadataParam): Promise<FetchResponse<200, ListPostgresProcessesResponse200>>;
    /**
     * List the top 50 queries by total execution time (from `pg_stat_statements`) on a
     * Postgres instance by ID.
     *
     *
     * @summary List top queries
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgresTopQueries(metadata: ListPostgresTopQueriesMetadataParam): Promise<FetchResponse<200, ListPostgresTopQueriesResponse200>>;
    /**
     * List the sizes of databases, tables, and indexes on a Postgres instance by ID.
     *
     *
     * @summary List database, table, and index sizes
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgresSizes(metadata: ListPostgresSizesMetadataParam): Promise<FetchResponse<200, ListPostgresSizesResponse200>>;
    /**
     * List the number of sequential scans performed against each table on a Postgres instance
     * by ID.
     *
     *
     * @summary List table scans
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listPostgresTableScans(metadata: ListPostgresTableScansMetadataParam): Promise<FetchResponse<200, ListPostgresTableScansResponse200>>;
    /**
     * List projects matching the provided filters. If no filters are provided, all projects
     * are returned.
     *
     *
     * @summary List projects
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listProjects(metadata?: ListProjectsMetadataParam): Promise<FetchResponse<200, ListProjectsResponse200>>;
    /**
     * Create a new project.
     *
     *
     * @summary Create project
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createProject(body: ProjectPostInput): Promise<FetchResponse<201, Project>>;
    /**
     * Retrieve the project with the provided ID.
     *
     *
     * @summary Retrieve Project
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveProject(metadata: RetrieveProjectMetadataParam): Promise<FetchResponse<200, Project>>;
    /**
     * Update the details of a project.
     *
     * To update the details of a particular _environment_ in the project, instead use the
     * [Update environment](https://api-docs.render.com/reference/update-environment) endpoint.
     *
     *
     * @summary Update project
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateProject(body: ProjectPatchInput, metadata: UpdateProjectMetadataParam): Promise<FetchResponse<200, Project>>;
    /**
     * Delete the project with the provided ID.
     *
     * Requires _all_ of the project's environments to be empty (i.e., they must contain no
     * services or other resources). Otherwise, deletion fails with a `409` response.
     *
     * To delete a non-empty project, do one of the following:
     * - First move or delete all contained services and other resources.
     * - Delete the project in the [Render Dashboard](https://dashboard.render.com).
     *
     *
     * @summary Delete project
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteProject(metadata: DeleteProjectMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a new environment belonging to the project with the provided ID.
     *
     *
     * @summary Create environment
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createEnvironment(body: EnvironmentPostInput): Promise<FetchResponse<201, Environment>>;
    /**
     * List a particular project's environments matching the provided filters. If no filters
     * are provided, all environments are returned.
     *
     *
     * @summary List environments
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listEnvironments(metadata: ListEnvironmentsMetadataParam): Promise<FetchResponse<200, ListEnvironmentsResponse200>>;
    /**
     * Retrieve the environment with the provided ID.
     *
     * @summary Retrieve environment
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveEnvironment(metadata: RetrieveEnvironmentMetadataParam): Promise<FetchResponse<200, Environment>>;
    /**
     * Update the details of the environment with the provided ID.
     *
     * @summary Update environment
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvironment(body: EnvironmentPatchInput, metadata: UpdateEnvironmentMetadataParam): Promise<FetchResponse<200, Environment>>;
    /**
     * Delete the environment with the provided ID.
     *
     * Requires the environment to be empty (i.e., it must contain no services or other
     * resources). Otherwise, deletion fails with a `409` response.
     *
     * To delete a non-empty environment, do one of the following:
     * - First move or delete all contained services and other resources.
     * - Delete the environment in the [Render Dashboard](https://dashboard.render.com).
     *
     *
     * @summary Delete environment
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteEnvironment(metadata: DeleteEnvironmentMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Add resources to the environment with the provided ID.
     *
     *
     * @summary Add resources to environment
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    addResourcesToEnvironment(body: EnvironmentResourcesPostInput, metadata: AddResourcesToEnvironmentMetadataParam): Promise<FetchResponse<201, Environment>>;
    /**
     * Remove resources from the environment with the provided ID.
     *
     *
     * @summary Remove resources from environment
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    removeResourcesFromEnvironment(metadata: RemoveResourcesFromEnvironmentMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List environment groups matching the provided filters. If no filters are provided, all
     * environment groups are returned.
     *
     *
     * @summary List environment groups
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listEnvGroups(metadata?: ListEnvGroupsMetadataParam): Promise<FetchResponse<200, ListEnvGroupsResponse200>>;
    /**
     * Create a new environment group.
     *
     *
     * @summary Create environment group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createEnvGroup(body: EnvGroupPostInput): Promise<FetchResponse<201, EnvGroup>>;
    /**
     * Retrieve an environment group by ID.
     *
     *
     * @summary Retrieve environment group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveEnvGroup(metadata: RetrieveEnvGroupMetadataParam): Promise<FetchResponse<200, EnvGroup>>;
    /**
     * Update the attributes of an environment group.
     *
     * @summary Update environment group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvGroup(body: EnvGroupPatchInput, metadata: UpdateEnvGroupMetadataParam): Promise<FetchResponse<200, EnvGroup>>;
    /**
     * Delete the environment group with the provided ID, including all environment variables
     * and secret files it contains.
     *
     * @summary Delete environment group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteEnvGroup(metadata: DeleteEnvGroupMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Link a particular service to a particular environment group.
     *
     * The linked service will have access to the environment variables and secret files in the
     * group.
     *
     *
     * @summary Link service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    linkServiceToEnvGroup(metadata: LinkServiceToEnvGroupMetadataParam): Promise<FetchResponse<200, EnvGroup>>;
    /**
     * Unlink a particular service from a particular environment group.
     *
     * The service will lose access to the environment variables and secret files in the group.
     *
     *
     * @summary Unlink service
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    unlinkServiceFromEnvGroup(metadata: UnlinkServiceFromEnvGroupMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve a particular environment variable in a particular environment group.
     *
     *
     * @summary Retrieve environment variable
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveEnvGroupEnvVar(metadata: RetrieveEnvGroupEnvVarMetadataParam): Promise<FetchResponse<200, EnvVar>>;
    /**
     * Add or update a particular environment variable in a particular environment group.
     *
     *
     * @summary Add or update environment variable
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvGroupEnvVar(body: AddUpdateEnvVarInput, metadata: UpdateEnvGroupEnvVarMetadataParam): Promise<FetchResponse<200, EnvGroup>>;
    /**
     * Remove a particular environment variable from a particular environment group.
     *
     *
     * @summary Remove environment variable
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteEnvGroupEnvVar(metadata: DeleteEnvGroupEnvVarMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve a particular secret file in a particular environment group.
     *
     *
     * @summary Retrieve secret file
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveEnvGroupSecretFile(metadata: RetrieveEnvGroupSecretFileMetadataParam): Promise<FetchResponse<200, SecretFile>>;
    /**
     * Add or update a particular secret file in an particular environment group.
     *
     *
     * @summary Add or update secret file
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvGroupSecretFile(body: UpdateEnvGroupSecretFileBodyParam, metadata: UpdateEnvGroupSecretFileMetadataParam): Promise<FetchResponse<200, EnvGroup>>;
    /**
     * Remove a particular secret file from a particular environment group.
     *
     *
     * @summary Remove secret file
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteEnvGroupSecretFile(metadata: DeleteEnvGroupSecretFileMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List scheduled and/or recent maintenance runs for specified resources.
     *
     *
     * @summary List maintenance runs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listMaintenance(metadata?: ListMaintenanceMetadataParam): Promise<FetchResponse<200, ListMaintenanceResponse200>>;
    /**
     * Retrieve the maintenance run with the provided ID.
     *
     * @summary Retrieve maintenance run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveMaintenance(metadata: RetrieveMaintenanceMetadataParam): Promise<FetchResponse<200, RetrieveMaintenanceResponse200>>;
    /**
     * Update the maintenance run with the provided ID.
     *
     * Updates from this endpoint are asynchronous. To check your update's status, use the
     * [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance)
     * endpoint.
     *
     *
     * @summary Update maintenance run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateMaintenance(body: UpdateMaintenanceBodyParam, metadata: UpdateMaintenanceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Trigger the scheduled maintenance run with the provided ID.
     *
     * Triggering maintenance is asynchronous. To check whether maintenance has started, use
     * the [Retrieve maintenance
     * run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.
     *
     * As maintenance progresses, the run's `state` will change from `scheduled` to other
     * values, such as `in_progress` and `succeeded`.
     *
     *
     * @summary Trigger maintenance run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    triggerMaintenance(metadata: TriggerMaintenanceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a build source that can be linked to one or more
     * services in the same workspace.
     *
     * Exactly one of `git` or `image` must be set:
     * - `git`: the build source is git-backed. The code is built in
     *    the requested `region` (defaults to `oregon`).
     * - `image`: the build source is image-backed. It points at an
     *   existing image in an external registry; no build is performed.
     *
     * `envVars`, `secretFiles`, and `envGroupIds` set the build-time
     * environment and are only valid for `git` sources; the request fails
     * if any are provided with `image`.
     *
     *
     * @summary Create a build source
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    createBuildSource(body: CreateBuildSourceBodyParam): Promise<FetchResponse<201, CreateBuildSourceResponse201>>;
    /**
     * List build sources matching the provided filters. If `ownerId` is
     * omitted, returns build sources across every workspace you can view.
     *
     *
     * @summary List build sources
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    listBuildSources(metadata?: ListBuildSourcesMetadataParam): Promise<FetchResponse<200, ListBuildSourcesResponse200>>;
    /**
     * Retrieve a shared build source by ID
     *
     *
     * @summary Retrieve a build source
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    getBuildSource(metadata: GetBuildSourceMetadataParam): Promise<FetchResponse<200, GetBuildSourceResponse200>>;
    /**
     * Update a shared build source. Each top-level field is a true patch,
     * unset fields are left unchanged.
     *
     * Supplying `git` or `image` can change the build source's
     * underlying identity:
     * - `image` on a git-backed build source switches it to image-backed
     * - `git` on an image-backed build source switches it to git-backed
     * - `git` on a build source that's already git-backed is a pure
     *   patch onto the existing config
     *
     *
     * @summary Update a build source
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    updateBuildSource(body: UpdateBuildSourceBodyParam, metadata: UpdateBuildSourceMetadataParam): Promise<FetchResponse<200, UpdateBuildSourceResponse200>>;
    /**
     * Delete the build source with the provided ID.
     *
     *
     * @summary Delete a build source
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     */
    deleteBuildSource(metadata: DeleteBuildSourceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List builds in a build source, newest first. Pass the last item's
     * `cursor` as the `cursor` parameter to fetch the next page.
     *
     *
     * @summary List builds in a build source
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listBuildsInBuildSource(metadata: ListBuildsInBuildSourceMetadataParam): Promise<FetchResponse<200, ListBuildsInBuildSourceResponse200>>;
    /**
     * Start a new build of the build source at the current HEAD of its
     * branch, even if an up-to-date build already exists.
     *
     * By default, all services linked to the build source with autodeploy enabled
     * will be deployed. Use `deploy.serviceScope` to override this and choose specific
     * linked services.
     *
     * Updating a build source or its build-time environment (env vars,
     * secret files, env groups) with the REST API does not build it. Call
     * this endpoint after those changes to build them.
     *
     * Only `git` build sources can be built.
     *
     *
     * @summary Trigger a build
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    triggerBuildSourceBuild(body: TriggerBuildSourceBuildBodyParam, metadata: TriggerBuildSourceBuildMetadataParam): Promise<FetchResponse<201, TriggerBuildSourceBuildResponse201>>;
    triggerBuildSourceBuild(metadata: TriggerBuildSourceBuildMetadataParam): Promise<FetchResponse<201, TriggerBuildSourceBuildResponse201>>;
    /**
     * Retrieve a build of a build source, including its status.
     *
     *
     * @summary Retrieve a build
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveBuildSourceBuild(metadata: RetrieveBuildSourceBuildMetadataParam): Promise<FetchResponse<200, RetrieveBuildSourceBuildResponse200>>;
    /**
     * List all environment variables for the build source with the provided ID.
     *
     *
     * @summary List environment variables
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getEnvVarsForBuildSource(metadata: GetEnvVarsForBuildSourceMetadataParam): Promise<FetchResponse<200, GetEnvVarsForBuildSourceResponse200>>;
    /**
     * Replace all environment variables for a build source with the provided list of
     * environment variables.
     *
     * @summary Update environment variables
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateEnvVarsForBuildSource(body: UpdateEnvVarsForBuildSourceBodyParam, metadata: UpdateEnvVarsForBuildSourceMetadataParam): Promise<FetchResponse<200, UpdateEnvVarsForBuildSourceResponse200>>;
    /**
     * Retrieve a particular environment variable for a particular build source.
     *
     * This only applies to environment variables set directly on the build source, not to
     * environment variables in a linked environment group.
     *
     *
     * @summary Retrieve environment variable
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveBuildSourceEnvVar(metadata: RetrieveBuildSourceEnvVarMetadataParam): Promise<FetchResponse<200, EnvVar>>;
    /**
     * Add or update a particular environment variable for a particular build source.
     *
     * This only applies to environment variables set directly on the build source, not to
     * environment variables in a linked environment group.
     *
     *
     * @summary Add or update environment variable
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateBuildSourceEnvVar(body: AddUpdateEnvVarInput, metadata: UpdateBuildSourceEnvVarMetadataParam): Promise<FetchResponse<200, EnvVar>>;
    /**
     * Delete a particular environment variable from a particular build source.
     *
     * This only applies to environment variables set directly on the build source, not to
     * environment variables in a linked environment group.
     *
     *
     * @summary Delete environment variable
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteBuildSourceEnvVar(metadata: DeleteBuildSourceEnvVarMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List all secret files for the build source with the provided ID.
     *
     *
     * @summary List secret files
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSecretFilesForBuildSource(metadata: ListSecretFilesForBuildSourceMetadataParam): Promise<FetchResponse<200, ListSecretFilesForBuildSourceResponse200>>;
    /**
     * Replace all secret files for a build source with the provided list of secret files.
     *
     * **Any of the build source's existing secret files not included in this request will be
     * deleted.**
     *
     * This only applies to secret files set directly on the build source, not to secret files
     * in a linked environment group.
     *
     *
     * @summary Update secret files
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateSecretFilesForBuildSource(body: UpdateSecretFilesForBuildSourceBodyParam, metadata: UpdateSecretFilesForBuildSourceMetadataParam): Promise<FetchResponse<200, UpdateSecretFilesForBuildSourceResponse200>>;
    /**
     * Retrieve a particular secret file for a particular build source.
     *
     * This only applies to secret files set directly on the build source, not to secret files
     * in a linked environment group.
     *
     *
     * @summary Retrieve secret file
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveBuildSourceSecretFile(metadata: RetrieveBuildSourceSecretFileMetadataParam): Promise<FetchResponse<200, SecretFile>>;
    /**
     * Add or update a particular secret file for a particular build source.
     *
     * This only applies to secret files set directly on the build source, not to secret files
     * in a linked environment group.
     *
     *
     * @summary Add or update secret file
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    addOrUpdateBuildSourceSecretFile(body: AddOrUpdateBuildSourceSecretFileBodyParam, metadata: AddOrUpdateBuildSourceSecretFileMetadataParam): Promise<FetchResponse<201, SecretFile>>;
    /**
     * Delete a particular secret file from a particular build source.
     *
     * This only applies to secret files set directly on the build source, not to secret files
     * in a linked environment group.
     *
     *
     * @summary Delete secret file
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<406, types.Error> Unable to generate preferred media types as specified by Accept request header.
     * @throws FetchError<410, types.Error> The requested resource is no longer available.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteBuildSourceSecretFile(metadata: DeleteBuildSourceSecretFileMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Link a particular environment group to a particular build source.
     *
     * The build source will have access to the environment variables and secret files in the
     * group at build time.
     *
     *
     * @summary Link environment group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    linkEnvGroupToBuildSource(metadata: LinkEnvGroupToBuildSourceMetadataParam): Promise<FetchResponse<200, EnvGroup>>;
    /**
     * Unlink a particular environment group from a particular build source.
     *
     * The build source will lose access to the environment variables and secret files in the
     * group.
     *
     *
     * @summary Unlink environment group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    unlinkEnvGroupFromBuildSource(metadata: UnlinkEnvGroupFromBuildSourceMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a new webhook.
     *
     *
     * @summary Create a webhook
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createWebhook(body: CreateWebhookBodyParam): Promise<FetchResponse<201, CreateWebhookResponse201>>;
    /**
     * List webhooks
     *
     * @summary List webhooks
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listWebhooks(metadata?: ListWebhooksMetadataParam): Promise<FetchResponse<200, ListWebhooksResponse200>>;
    /**
     * Retrieve the webhook with the provided ID
     *
     * @summary Retrieve a webhook
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveWebhook(metadata: RetrieveWebhookMetadataParam): Promise<FetchResponse<200, RetrieveWebhookResponse200>>;
    /**
     * Update the webhook with the provided ID.
     *
     *
     * @summary Update a webhook
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateWebhook(body: UpdateWebhookBodyParam, metadata: UpdateWebhookMetadataParam): Promise<FetchResponse<200, UpdateWebhookResponse200>>;
    /**
     * Delete the webhook with the provided ID.
     *
     *
     * @summary Delete a webhook
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteWebhook(metadata: DeleteWebhookMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve a list of events that have been sent to this webhook, with optional filtering
     * by timestamp.
     *
     *
     * @summary List webhook events
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listWebhookEvents(metadata: ListWebhookEventsMetadataParam): Promise<FetchResponse<200, ListWebhookEventsResponse200>>;
    /**
     * List workflows that match the provided filters. If no filters are provided, all
     * workflows accessible by the authenticated user are returned.
     *
     * @summary List workflows
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listWorkflows(metadata?: ListWorkflowsMetadataParam): Promise<FetchResponse<200, ListWorkflowsResponse200>>;
    /**
     * Create a new workflow service with the specified configuration.
     *
     * @summary Create a workflow
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createWorkflow(body: CreateWorkflowBodyParam): Promise<FetchResponse<201, CreateWorkflowResponse201>>;
    /**
     * Retrieve the workflow service with the provided ID.
     *
     * @summary Retrieve workflow
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getWorkflow(metadata: GetWorkflowMetadataParam): Promise<FetchResponse<200, GetWorkflowResponse200>>;
    /**
     * Update the workflow service with the provided ID.
     *
     * @summary Update workflow
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateWorkflow(body: UpdateWorkflowBodyParam, metadata: UpdateWorkflowMetadataParam): Promise<FetchResponse<200, UpdateWorkflowResponse200>>;
    /**
     * Delete the workflow service with the provided ID.
     *
     * @summary Delete workflow
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteWorkflow(metadata: DeleteWorkflowMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List known versions of the workflow service with the provided ID.
     *
     * @summary List workflow versions
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listWorkflowVersions(metadata?: ListWorkflowVersionsMetadataParam): Promise<FetchResponse<200, ListWorkflowVersionsResponse200>>;
    /**
     * Creates and deploys a new version of a workflow.
     *
     * @summary Deploy a workflow version
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createWorkflowVersion(body: CreateWorkflowVersionBodyParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Retrieve the specific workflow service version with the provided ID.
     *
     * @summary Retrieve workflow version
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getWorkflowVersion(metadata: GetWorkflowVersionMetadataParam): Promise<FetchResponse<200, GetWorkflowVersionResponse200>>;
    /**
     * List workflow tasks that match the provided filters. If no filters are provided, all
     * task definitions accessible by the authenticated user are returned.
     *
     * @summary List tasks
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listTasks(metadata?: ListTasksMetadataParam): Promise<FetchResponse<200, ListTasksResponse200>>;
    /**
     * Retrieve the workflow task with the provided ID.
     *
     * @summary Retrieve task
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getTask(metadata: GetTaskMetadataParam): Promise<FetchResponse<200, GetTaskResponse200>>;
    /**
     * List task runs that match the provided filters. If no filters are provided, all task
     * runs accessible by the authenticated user are returned.
     *
     * @summary List task runs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listTaskRuns(metadata?: ListTaskRunsMetadataParam): Promise<FetchResponse<200, ListTaskRunsResponse200>>;
    /**
     * Kicks off a run of the workflow task with the provided ID, passing the provided input
     * data.
     *
     * @summary Run task
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createTask(body: CreateTaskBodyParam): Promise<FetchResponse<202, CreateTaskResponse202>>;
    /**
     * Establishes a unidirectional event stream. The server sends events as lines
     * formatted per the SSE spec. Clients should set `Accept: text/event-stream`
     * and keep the connection open.
     *
     * The server sends a `task.completed` event whenever a requested task run reaches
     * any terminal state (`completed`, `failed`, or `canceled`).
     * The `status` field of the payload indicates which state was reached.
     *
     * The server automatically closes the stream in the following cases:
     *
     * - All requested task runs have reached a terminal state.
     * - The stream has not sent any events for 30 minutes.
     *
     * For tasks with a timeout higher than 30 minutes, waiting clients should fall back
     * to polling with the [Retrieve task
     * run](https://api-docs.render.com/reference/gettaskrun)
     * endpoint.
     *
     *
     * @summary Stream realtime events (SSE)
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    streamTaskRunsEvents(metadata: StreamTaskRunsEventsMetadataParam): Promise<FetchResponse<200, StreamTaskRunsEventsResponse200>>;
    /**
     * Retrieve the workflow task run with the provided ID.
     *
     * @summary Retrieve task run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getTaskRun(metadata: GetTaskRunMetadataParam): Promise<FetchResponse<200, GetTaskRunResponse200>>;
    /**
     * Cancel a running task run with the provided ID.
     *
     * @summary Cancel task run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    cancelTaskRun(metadata: CancelTaskRunMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List workflow flows that match the provided filters. If no filters are provided, all
     * flow definitions accessible by the authenticated user are returned.
     *
     * @summary List flows
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listFlows(metadata?: ListFlowsMetadataParam): Promise<FetchResponse<200, ListFlowsResponse200>>;
    /**
     * Retrieve the workflow flow with the provided ID.
     *
     * @summary Retrieve flow
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getFlow(metadata: GetFlowMetadataParam): Promise<FetchResponse<200, GetFlowResponse200>>;
    /**
     * List flow runs that match the provided filters. If no filters are provided, all flow
     * runs accessible by the authenticated user are returned.
     *
     * @summary List flow runs
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listFlowRuns(metadata?: ListFlowRunsMetadataParam): Promise<FetchResponse<200, ListFlowRunsResponse200>>;
    /**
     * Starts a run of the workflow flow with the provided slug, passing the provided input
     * data.
     *
     * @summary Start flow run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    startFlowRun(body: StartFlowRunBodyParam): Promise<FetchResponse<202, StartFlowRunResponse202>>;
    /**
     * Retrieve the flow run with the provided ID, including its input and results.
     *
     * @summary Retrieve flow run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getFlowRun(metadata: GetFlowRunMetadataParam): Promise<FetchResponse<200, GetFlowRunResponse200>>;
    /**
     * Cancel a running flow run with the provided ID.
     *
     * @summary Cancel flow run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    cancelFlowRun(metadata: CancelFlowRunMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List the steps a flow run has recorded, in the order the flow started them. A page can
     * hold fewer than `limit` steps and still have more after it, so page until `hasMore` is
     * false.
     *
     * @summary List flow run steps
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listFlowRunSteps(metadata: ListFlowRunStepsMetadataParam): Promise<FetchResponse<200, ListFlowRunStepsResponse200>>;
    /**
     * Retrieve a single step of a flow run, including its input, result and error. A sequence
     * number can cover more than one step, so pass the `stepKey` the step listing reported to
     * address one of those.
     *
     * @summary Retrieve flow run step
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getFlowRunStep(metadata: GetFlowRunStepMetadataParam): Promise<FetchResponse<200, GetFlowRunStepResponse200>>;
    /**
     * Retrieve recorded failed step attempt
     *
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    getFlowRunStepAttempt(metadata: GetFlowRunStepAttemptMetadataParam): Promise<FetchResponse<200, GetFlowRunStepAttemptResponse200>>;
    /**
     * Create a sandbox and return its initial state. The sandbox might still be starting when
     * the response is returned. To use a saved snapshot or custom image, provide `snapshotId`,
     * `snapshotName`, `buildId`, or `buildName`.
     *
     *
     * @summary Create sandbox
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_snapshot_name`: `snapshotName` is malformed.
     * - Both `snapshotId` and `snapshotName` are provided. No error code is returned.
     * - `invalid_sandbox_name`: `name` exceeds 64 characters or starts with `sbx-`.
     * - `sandbox_group_limit_reached`: The workspace has no default sandbox group and has
     * reached its sandbox group limit.
     * - `invalid_sandbox_plan`: The plan is not supported. The error message lists accepted
     * plans.
     * - `invalid_timeout_seconds`: A nonzero `timeoutSeconds` is outside the range of 60 to
     * the workspace's maximum, which defaults to 2592000 (30 days).
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> The requested resource was not found.
     *
     * - `snapshot_not_found`: The snapshot ID does not exist or no available snapshot in the
     * group has the specified name.
     * - `build_not_found`: The specified build does not belong to the sandbox group, or no
     * build in the group has the specified name.
     *
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `snapshot_not_available`: The snapshot is not `available`. This also applies to
     * snapshots selected by name.
     * - `snapshot_plan_mismatch`: A runtime snapshot requires a different compute plan. This
     * also applies to snapshots selected by name.
     * - `sandbox_group_suspended`: The sandbox group is suspended.
     * - `build_not_succeeded`: The specified build has not succeeded, or no build with the
     * specified name has succeeded.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createSandbox(body: CreateSandboxBodyParam): Promise<FetchResponse<201, CreateSandboxResponse201>>;
    /**
     * List sandboxes in a workspace. Each request must specify one workspace. Sandboxes run in
     * the region of their sandbox group.
     *
     *
     * @summary List sandboxes
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxes(metadata: ListSandboxesMetadataParam): Promise<FetchResponse<200, ListSandboxesResponse200>>;
    /**
     * Create a sandbox group. The first group in a workspace becomes its default.
     *
     * @summary Create sandbox group
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - Another group in the workspace has the specified name.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createSandboxGroup(body: CreateSandboxGroupBodyParam): Promise<FetchResponse<201, CreateSandboxGroupResponse201>>;
    /**
     * List sandbox groups in a workspace, newest first. Returns up to 20 groups by default,
     * with a maximum of 100. To fetch the next page, pass the last result's cursor as
     * `cursor`. Continue until the response is empty.
     *
     *
     * @summary List sandbox groups
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxGroups(metadata: ListSandboxGroupsMetadataParam): Promise<FetchResponse<200, ListSandboxGroupsResponse200>>;
    /**
     * Retrieve the sandbox with the provided ID.
     *
     * @summary Retrieve sandbox
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSandbox(metadata: RetrieveSandboxMetadataParam): Promise<FetchResponse<200, RetrieveSandboxResponse200>>;
    /**
     * List execution records for the sandbox, ordered by start time, newest first.
     *
     * @summary List executions
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxExecutions(metadata: ListSandboxExecutionsMetadataParam): Promise<FetchResponse<200, ListSandboxExecutionsResponse200>>;
    /**
     * Retrieve one execution record for the sandbox.
     *
     * @summary Retrieve execution
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSandboxExecution(metadata: RetrieveSandboxExecutionMetadataParam): Promise<FetchResponse<200, RetrieveSandboxExecutionResponse200>>;
    /**
     * Terminate the sandbox with the provided ID. Returns HTTP 204 even if the sandbox is
     * already terminated. You can also terminate a sandbox while it is starting (`creating`).
     *
     *
     * @summary Terminate sandbox
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    terminateSandbox(metadata: TerminateSandboxMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Suspend the running sandbox with the provided ID. Returns HTTP 202 after the sandbox
     * starts suspending, or if it is already `suspending` or `suspended`. Retrieve the sandbox
     * until its status is `suspended`. Open commands and connections end. The next connection
     * resumes the sandbox.
     *
     *
     * @summary Suspend sandbox
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `sandbox_not_running`: The sandbox is not `running`, `suspending`, or `suspended`.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    suspendSandbox(metadata: SuspendSandboxMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Capture a snapshot of a running sandbox. Returns HTTP 202 with the snapshot in
     * `creating` status. Retrieve the snapshot until its status is `available` or `failed`.
     * The sandbox continues running, with a brief pause when capturing a runtime snapshot.
     *
     *
     * @summary Create sandbox snapshot
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_snapshot_name`: `name` is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `sandbox_not_running`: The sandbox is not `running`.
     * - `sandbox_group_suspended`: The sandbox group is suspended.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createSandboxSnapshot(body: CreateSandboxSnapshotBodyParam, metadata: CreateSandboxSnapshotMetadataParam): Promise<FetchResponse<202, CreateSandboxSnapshotResponse202>>;
    createSandboxSnapshot(metadata: CreateSandboxSnapshotMetadataParam): Promise<FetchResponse<202, CreateSandboxSnapshotResponse202>>;
    /**
     * Retrieve a sandbox group by ID.
     *
     * @summary Retrieve sandbox group
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSandboxGroup(metadata: RetrieveSandboxGroupMetadataParam): Promise<FetchResponse<200, RetrieveSandboxGroupResponse200>>;
    /**
     * Update a sandbox group's concurrency limit. The response contains the effective limit
     * after applying Render's limit for the workspace.
     *
     *
     * @summary Update sandbox group
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - `concurrencyLimit` is omitted or below 1.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateSandboxGroup(body: UpdateSandboxGroupBodyParam, metadata: UpdateSandboxGroupMetadataParam): Promise<FetchResponse<200, UpdateSandboxGroupResponse200>>;
    /**
     * List credentials in the sandbox group, sorted by credential ID. Returns credential
     * settings and metadata. These endpoints do not return secret values, including to admins.
     *
     *
     * @summary List sandbox group credentials
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxGroupCredentials(metadata: ListSandboxGroupCredentialsMetadataParam): Promise<FetchResponse<200, ListSandboxGroupCredentialsResponse200>>;
    /**
     * Configure a credential for injection into matching outbound HTTPS requests from
     * sandboxes in this group. Requires an admin. You assign the credential ID.
     *
     * Each group supports up to 25 credentials. Current credential settings and secret values
     * have a combined serialized size limit of 200 KiB (204800 bytes). Render retains the
     * current configuration and three distinct prior configurations per credential, with a
     * total storage limit of 1 MiB including version metadata.
     *
     * The response confirms the configuration was saved. It does not confirm that credential
     * injection is active for a particular sandbox.
     *
     *
     * @summary Create sandbox group credential
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * Temporary conflicts while applying credential changes can also cause this response.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createSandboxGroupCredential(body: CreateSandboxGroupCredentialBodyParam, metadata: CreateSandboxGroupCredentialMetadataParam): Promise<FetchResponse<201, CreateSandboxGroupCredentialResponse201>>;
    /**
     * Retrieve the settings and metadata for a credential in this sandbox group. These
     * endpoints do not return secret values, including to admins.
     *
     *
     * @summary Retrieve sandbox group credential
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSandboxGroupCredential(metadata: RetrieveSandboxGroupCredentialMetadataParam): Promise<FetchResponse<200, RetrieveSandboxGroupCredentialResponse200>>;
    /**
     * Update a credential. Developers can change `injection`, `methods`, `paths`, and
     * `enabled`. Changing `domain` or `value` requires an admin.
     *
     * Omitted top-level fields keep their current values. Providing `injection` replaces the
     * entire object. Its `template` defaults to `${SECRET}` when omitted. An empty `methods`
     * or `paths` list removes that filter. Providing `value` creates a new version. The
     * combined serialized size of current credential settings and secret values in the group
     * must remain within 200 KiB (204800 bytes).
     *
     * The response confirms the configuration was saved. It does not confirm that credential
     * injection is active for a particular sandbox.
     *
     *
     * @summary Update sandbox group credential
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     *
     * Changing `domain` or `value` requires an admin.
     *
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * Temporary conflicts while applying credential changes can also cause this response.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    updateSandboxGroupCredential(body: UpdateSandboxGroupCredentialBodyParam, metadata: UpdateSandboxGroupCredentialMetadataParam): Promise<FetchResponse<200, UpdateSandboxGroupCredentialResponse200>>;
    /**
     * Delete a credential from the sandbox group. Requires an admin. Repeated delete requests
     * are accepted, including if the credential is already absent.
     *
     *
     * @summary Delete sandbox group credential
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * Temporary conflicts while applying credential changes can also cause this response.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteSandboxGroupCredential(metadata: DeleteSandboxGroupCredentialMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List retained credential versions, newest version ID first. Versions with identical
     * settings and secret values share a fingerprint.
     *
     * Render retains the current configuration and the three distinct prior configurations
     * most recently active. When an older configuration is removed, all versions that refer to
     * it are also removed. These endpoints do not return secret values.
     *
     *
     * @summary List sandbox credential versions
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxGroupCredentialVersions(metadata: ListSandboxGroupCredentialVersionsMetadataParam): Promise<FetchResponse<200, ListSandboxGroupCredentialVersionsResponse200>>;
    /**
     * Restore a retained credential version, including its routing settings, injection
     * settings, and secret value, as a new current version. Requires an admin.
     *
     * The new version has a higher ID, records who restored it and when, and identifies the
     * source in `restoredFromVersionId`. Its fingerprint matches the source version. Render
     * retains the current configuration and the three distinct prior configurations most
     * recently active. Removing an older configuration also removes all versions that refer to
     * it.
     *
     * The response confirms the configuration was saved. It does not confirm that credential
     * injection is active for a particular sandbox.
     *
     * These endpoints do not return secret values.
     *
     *
     * @summary Restore sandbox credential configuration
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * Temporary conflicts while applying credential changes can also cause this response.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    restoreSandboxGroupCredential(body: RestoreSandboxGroupCredentialBodyParam, metadata: RestoreSandboxGroupCredentialMetadataParam): Promise<FetchResponse<200, RestoreSandboxGroupCredentialResponse200>>;
    /**
     * List builds in a sandbox group, newest first.
     *
     * @summary List sandbox builds
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - `invalid_status`: A requested build status is not supported.
     * - `invalid_cursor`: The cursor is malformed.
     * - `invalid_limit`: The limit is outside the range 1–100.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxBuilds(metadata: ListSandboxBuildsMetadataParam): Promise<FetchResponse<200, ListSandboxBuildsResponse200>>;
    /**
     * Start converting an OCI container image into an image that sandboxes can use. New builds
     * run asynchronously. Retrieve the build until its status is `succeeded` or `failed`.
     * After it succeeds, provide its ID as `buildId` when creating a sandbox.
     *
     * If the group already has a pending, running, or succeeded build for the same name and
     * image digest, Render returns that build. Retrying a failed build starts a new build.
     *
     *
     * @summary Create sandbox build
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - The image is invalid or the image registry cannot serve it. The error message explains
     * the problem.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `sandbox_group_suspended`: The group is suspended.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * The group has reached its limit for pending and running builds. The error message
     * includes the limit.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    createSandboxBuild(body: CreateSandboxBuildBodyParam, metadata: CreateSandboxBuildMetadataParam): Promise<FetchResponse<201, CreateSandboxBuildResponse201>>;
    /**
     * Retrieve a build by ID.
     *
     * @summary Retrieve sandbox build
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - The build ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> The requested resource was not found.
     *
     * - `build_not_found`: The build does not exist or belongs to another sandbox group.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSandboxBuild(metadata: RetrieveSandboxBuildMetadataParam): Promise<FetchResponse<200, RetrieveSandboxBuildResponse200>>;
    /**
     * Delete a build of a sandbox image. The build no longer appears in lists and cannot be
     * retrieved or used to create sandboxes, including by image name. Repeated requests to
     * delete the build return HTTP 204.
     *
     *
     * @summary Delete sandbox build
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - The build ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> The requested resource was not found.
     *
     * - `build_not_found`: The build does not exist or belongs to another sandbox group.
     *
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `image_in_use`: Sandboxes that have not terminated or errored, or unexpired snapshots
     * that have not failed, still depend on this build. This includes suspended sandboxes and
     * snapshots of sandboxes restored from earlier snapshots of the build. The error message
     * lists up to 10 dependencies. Terminate the sandboxes and delete the snapshots, or wait
     * for them to expire, before retrying.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteSandboxBuild(metadata: DeleteSandboxBuildMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * List snapshots in a sandbox group, newest first. Excludes expired and deleted snapshots.
     *
     *
     * @summary List sandbox snapshots
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - `invalid_owner_id`: The workspace ID is missing or repeated.
     * - `invalid_status`: A requested snapshot status is not supported.
     * - `invalid_cursor`: The cursor is malformed or unknown.
     * - `invalid_limit`: The limit is outside the range 1–100.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    listSandboxSnapshots(metadata: ListSandboxSnapshotsMetadataParam): Promise<FetchResponse<200, ListSandboxSnapshotsResponse200>>;
    /**
     * Retrieve a snapshot by ID.
     *
     * @summary Retrieve sandbox snapshot
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - `invalid_snapshot_id`: The snapshot ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> The requested resource was not found.
     *
     * - The snapshot is deleted, expired, or belongs to another sandbox group.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    retrieveSandboxSnapshot(metadata: RetrieveSandboxSnapshotMetadataParam): Promise<FetchResponse<200, RetrieveSandboxSnapshotResponse200>>;
    /**
     * Delete a snapshot. Sandboxes created from it are not affected. Returns HTTP 204 if the
     * snapshot is already deleted or expired.
     *
     *
     * @summary Delete sandbox snapshot
     * @throws FetchError<400, types.Error> The request is invalid.
     *
     * - `invalid_sandbox_group_id`: The group ID is malformed.
     * - `invalid_snapshot_id`: The snapshot ID is malformed.
     *
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> The requested resource was not found.
     *
     * - The snapshot belongs to another sandbox group.
     *
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `snapshot_creating`: Capture is still in progress.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    deleteSandboxSnapshot(metadata: DeleteSandboxSnapshotMetadataParam): Promise<FetchResponse<number, unknown>>;
    /**
     * Create a short-lived connect token for a command run in this sandbox. Send the command
     * to the URL in the response, using the token as the bearer token. The token authorizes
     * only the requested operation.
     *
     *
     * @summary Create a connect token for a sandbox run
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `sandbox_not_running`: The sandbox is terminated or errored.
     * - `sandbox_group_suspended`: The sandbox group is suspended.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    connectSandboxRun(metadata: ConnectSandboxRunMetadataParam): Promise<FetchResponse<201, ConnectSandboxRunResponse201>>;
    /**
     * Create a short-lived connect token for a file upload or download. Transfer the file
     * directly to or from the URL in the response, using the token as the bearer token. The
     * token authorizes only the specified sandbox, operation, and path. Its expiration time is
     * returned in `expiresAt`.
     *
     * Use `application/octet-stream` for a single file or `application/x-tar` for a directory
     * archive. For gzip compression, also set `Content-Encoding: gzip`. Directory downloads
     * return `application/x-tar` with `Content-Encoding: gzip`.
     *
     *
     * @summary Mint a connect token for a sandbox file transfer
     * @throws FetchError<400, types.Error> The request could not be understood by the server.
     * @throws FetchError<401, types.Error> Authorization information is missing or invalid.
     * @throws FetchError<403, types.Error> You do not have permissions for the requested resource. If a scoped API token does not
     * satisfy the endpoint's minimum scope requirements, the response has code
     * insufficient_token_scope and its message lists all minimum required scopes. Broader
     * scopes that include their permissions also satisfy the requirements. Passing this check
     * does not guarantee access to the requested resource or to conditional operations.
     * @throws FetchError<404, types.Error> Unable to find the requested resource.
     * @throws FetchError<409, types.Error> The current state of the resource conflicts with this request.
     *
     * - `sandbox_not_running`: The sandbox is terminated or errored.
     * - `sandbox_group_suspended`: The sandbox group is suspended.
     *
     * @throws FetchError<429, types.Error> Rate limit has been surpassed.
     *
     * Rate-limited endpoints also return `RateLimit-Limit`, `RateLimit-Remaining`, and
     * `RateLimit-Reset` on successful responses so clients can track their remaining quota.
     *
     * @throws FetchError<500, types.Error> An unexpected server error has occurred.
     * @throws FetchError<503, types.Error> Server currently unavailable.
     */
    connectSandboxFiles(metadata: ConnectSandboxFilesMetadataParam): Promise<FetchResponse<201, ConnectSandboxFilesResponse201>>;
}

export { SDK as default };
