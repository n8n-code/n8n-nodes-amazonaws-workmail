import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Associate Delegate To Resource",
					"value": "Associate Delegate To Resource",
					"action": "Associate Delegate To Resource",
					"description": "Adds a member (user or group) to the resource's set of delegates.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.AssociateDelegateToResource"
						}
					}
				},
				{
					"name": "Associate Member To Group",
					"value": "Associate Member To Group",
					"action": "Associate Member To Group",
					"description": "Adds a member (user or group) to the group's set.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.AssociateMemberToGroup"
						}
					}
				},
				{
					"name": "Assume Impersonation Role",
					"value": "Assume Impersonation Role",
					"action": "Assume Impersonation Role",
					"description": "Assumes an impersonation role for the given WorkMail organization. This method returns an authentication token you can use to make impersonated calls.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.AssumeImpersonationRole"
						}
					}
				},
				{
					"name": "Cancel Mailbox Export Job",
					"value": "Cancel Mailbox Export Job",
					"action": "Cancel Mailbox Export Job",
					"description": "<p>Cancels a mailbox export job.</p> <note> <p>If the mailbox export job is near completion, it might not be possible to cancel it.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CancelMailboxExportJob"
						}
					}
				},
				{
					"name": "Create Alias",
					"value": "Create Alias",
					"action": "Create Alias",
					"description": "Adds an alias to the set of a given member (user or group) of WorkMail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateAlias"
						}
					}
				},
				{
					"name": "Create Availability Configuration",
					"value": "Create Availability Configuration",
					"action": "Create Availability Configuration",
					"description": "Creates an <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration"
						}
					}
				},
				{
					"name": "Create Group",
					"value": "Create Group",
					"action": "Create Group",
					"description": "Creates a group that can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateGroup"
						}
					}
				},
				{
					"name": "Create Impersonation Role",
					"value": "Create Impersonation Role",
					"action": "Create Impersonation Role",
					"description": "<p>Creates an impersonation role for the given WorkMail organization.</p> <p> <i>Idempotency</i> ensures that an API request completes no more than one time. With an idempotent request, if the original request completes successfully, any subsequent retries also complete successfully without performing any further actions.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateImpersonationRole"
						}
					}
				},
				{
					"name": "Create Mobile Device Access Rule",
					"value": "Create Mobile Device Access Rule",
					"action": "Create Mobile Device Access Rule",
					"description": "Creates a new mobile device access rule for the specified WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule"
						}
					}
				},
				{
					"name": "Create Organization",
					"value": "Create Organization",
					"action": "Create Organization",
					"description": "<p>Creates a new WorkMail organization. Optionally, you can choose to associate an existing AWS Directory Service directory with your organization. If an AWS Directory Service directory ID is specified, the organization alias must match the directory alias. If you choose not to associate an existing directory with your organization, then we create a new WorkMail directory for you. For more information, see <a href=\"https://docs.aws.amazon.com/workmail/latest/adminguide/add_new_organization.html\">Adding an organization</a> in the <i>WorkMail Administrator Guide</i>.</p> <p>You can associate multiple email domains with an organization, then choose your default email domain from the WorkMail console. You can also associate a domain that is managed in an Amazon Route 53 public hosted zone. For more information, see <a href=\"https://docs.aws.amazon.com/workmail/latest/adminguide/add_domain.html\">Adding a domain</a> and <a href=\"https://docs.aws.amazon.com/workmail/latest/adminguide/default_domain.html\">Choosing the default domain</a> in the <i>WorkMail Administrator Guide</i>.</p> <p>Optionally, you can use a customer managed key from AWS Key Management Service (AWS KMS) to encrypt email for your organization. If you don't associate an AWS KMS key, WorkMail creates a default, AWS managed key for you.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateOrganization"
						}
					}
				},
				{
					"name": "Create Resource",
					"value": "Create Resource",
					"action": "Create Resource",
					"description": "Creates a new WorkMail resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateResource"
						}
					}
				},
				{
					"name": "Create User",
					"value": "Create User",
					"action": "Create User",
					"description": "Creates a user who can be used in WorkMail by calling the <a>RegisterToWorkMail</a> operation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.CreateUser"
						}
					}
				},
				{
					"name": "Delete Access Control Rule",
					"value": "Delete Access Control Rule",
					"action": "Delete Access Control Rule",
					"description": "<p>Deletes an access control rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteAccessControlRule"
						}
					}
				},
				{
					"name": "Delete Alias",
					"value": "Delete Alias",
					"action": "Delete Alias",
					"description": "Remove one or more specified aliases from a set of aliases for a given user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteAlias"
						}
					}
				},
				{
					"name": "Delete Availability Configuration",
					"value": "Delete Availability Configuration",
					"action": "Delete Availability Configuration",
					"description": "Deletes the <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration"
						}
					}
				},
				{
					"name": "Delete Email Monitoring Configuration",
					"value": "Delete Email Monitoring Configuration",
					"action": "Delete Email Monitoring Configuration",
					"description": "Deletes the email monitoring configuration for a specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration"
						}
					}
				},
				{
					"name": "Delete Group",
					"value": "Delete Group",
					"action": "Delete Group",
					"description": "Deletes a group from WorkMail.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteGroup"
						}
					}
				},
				{
					"name": "Delete Impersonation Role",
					"value": "Delete Impersonation Role",
					"action": "Delete Impersonation Role",
					"description": "Deletes an impersonation role for the given WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteImpersonationRole"
						}
					}
				},
				{
					"name": "Delete Mailbox Permissions",
					"value": "Delete Mailbox Permissions",
					"action": "Delete Mailbox Permissions",
					"description": "Deletes permissions granted to a member (user or group).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions"
						}
					}
				},
				{
					"name": "Delete Mobile Device Access Override",
					"value": "Delete Mobile Device Access Override",
					"action": "Delete Mobile Device Access Override",
					"description": "<p>Deletes the mobile device access override for the given WorkMail organization, user, and device.</p> <note> <p>Deleting already deleted and non-existing overrides does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride"
						}
					}
				},
				{
					"name": "Delete Mobile Device Access Rule",
					"value": "Delete Mobile Device Access Rule",
					"action": "Delete Mobile Device Access Rule",
					"description": "<p>Deletes a mobile device access rule for the specified WorkMail organization.</p> <note> <p>Deleting already deleted and non-existing rules does not produce an error. In those cases, the service sends back an HTTP 200 response with an empty HTTP body.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule"
						}
					}
				},
				{
					"name": "Delete Organization",
					"value": "Delete Organization",
					"action": "Delete Organization",
					"description": "Deletes an WorkMail organization and all underlying AWS resources managed by WorkMail as part of the organization. You can choose whether to delete the associated directory. For more information, see <a href=\"https://docs.aws.amazon.com/workmail/latest/adminguide/remove_organization.html\">Removing an organization</a> in the <i>WorkMail Administrator Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteOrganization"
						}
					}
				},
				{
					"name": "Delete Resource",
					"value": "Delete Resource",
					"action": "Delete Resource",
					"description": "Deletes the specified resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteResource"
						}
					}
				},
				{
					"name": "Delete Retention Policy",
					"value": "Delete Retention Policy",
					"action": "Delete Retention Policy",
					"description": "Deletes the specified retention policy from the specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteRetentionPolicy"
						}
					}
				},
				{
					"name": "Delete User",
					"value": "Delete User",
					"action": "Delete User",
					"description": "<p>Deletes a user from WorkMail and all subsequent systems. Before you can delete a user, the user state must be <code>DISABLED</code>. Use the <a>DescribeUser</a> action to confirm the user state.</p> <p>Deleting a user is permanent and cannot be undone. WorkMail archives user mailboxes for 30 days before they are permanently removed.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeleteUser"
						}
					}
				},
				{
					"name": "Deregister From Work Mail",
					"value": "Deregister From Work Mail",
					"action": "Deregister From Work Mail",
					"description": "Mark a user, group, or resource as no longer used in WorkMail. This action disassociates the mailbox and schedules it for clean-up. WorkMail keeps mailboxes for 30 days before they are permanently removed. The functionality in the console is <i>Disable</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeregisterFromWorkMail"
						}
					}
				},
				{
					"name": "Deregister Mail Domain",
					"value": "Deregister Mail Domain",
					"action": "Deregister Mail Domain",
					"description": "Removes a domain from WorkMail, stops email routing to WorkMail, and removes the authorization allowing WorkMail use. SES keeps the domain because other applications may use it. You must first remove any email address used by WorkMail entities before you remove the domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DeregisterMailDomain"
						}
					}
				},
				{
					"name": "Describe Email Monitoring Configuration",
					"value": "Describe Email Monitoring Configuration",
					"action": "Describe Email Monitoring Configuration",
					"description": "Describes the current email monitoring configuration for a specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration"
						}
					}
				},
				{
					"name": "Describe Group",
					"value": "Describe Group",
					"action": "Describe Group",
					"description": "Returns the data available for the group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeGroup"
						}
					}
				},
				{
					"name": "Describe Inbound Dmarc Settings",
					"value": "Describe Inbound Dmarc Settings",
					"action": "Describe Inbound Dmarc Settings",
					"description": "Lists the settings in a DMARC policy for a specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings"
						}
					}
				},
				{
					"name": "Describe Mailbox Export Job",
					"value": "Describe Mailbox Export Job",
					"action": "Describe Mailbox Export Job",
					"description": "Describes the current status of a mailbox export job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeMailboxExportJob"
						}
					}
				},
				{
					"name": "Describe Organization",
					"value": "Describe Organization",
					"action": "Describe Organization",
					"description": "Provides more information regarding a given organization based on its identifier.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeOrganization"
						}
					}
				},
				{
					"name": "Describe Resource",
					"value": "Describe Resource",
					"action": "Describe Resource",
					"description": "Returns the data available for the resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeResource"
						}
					}
				},
				{
					"name": "Describe User",
					"value": "Describe User",
					"action": "Describe User",
					"description": "Provides information regarding the user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DescribeUser"
						}
					}
				},
				{
					"name": "Disassociate Delegate From Resource",
					"value": "Disassociate Delegate From Resource",
					"action": "Disassociate Delegate From Resource",
					"description": "Removes a member from the resource's set of delegates.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource"
						}
					}
				},
				{
					"name": "Disassociate Member From Group",
					"value": "Disassociate Member From Group",
					"action": "Disassociate Member From Group",
					"description": "Removes a member from a group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup"
						}
					}
				},
				{
					"name": "Get Access Control Effect",
					"value": "Get Access Control Effect",
					"action": "Get Access Control Effect",
					"description": "Gets the effects of an organization's access control rules as they apply to a specified IPv4 address, access protocol action, and user ID or impersonation role ID. You must provide either the user ID or impersonation role ID. Impersonation role ID can only be used with Action EWS.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetAccessControlEffect"
						}
					}
				},
				{
					"name": "Get Default Retention Policy",
					"value": "Get Default Retention Policy",
					"action": "Get Default Retention Policy",
					"description": "Gets the default retention policy details for the specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy"
						}
					}
				},
				{
					"name": "Get Impersonation Role",
					"value": "Get Impersonation Role",
					"action": "Get Impersonation Role",
					"description": "Gets the impersonation role details for the given WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetImpersonationRole"
						}
					}
				},
				{
					"name": "Get Impersonation Role Effect",
					"value": "Get Impersonation Role Effect",
					"action": "Get Impersonation Role Effect",
					"description": "Tests whether the given impersonation role can impersonate a target user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect"
						}
					}
				},
				{
					"name": "Get Mail Domain",
					"value": "Get Mail Domain",
					"action": "Get Mail Domain",
					"description": "Gets details for a mail domain, including domain records required to configure your domain with recommended security.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetMailDomain"
						}
					}
				},
				{
					"name": "Get Mailbox Details",
					"value": "Get Mailbox Details",
					"action": "Get Mailbox Details",
					"description": "Requests a user's mailbox details for a specified organization and user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetMailboxDetails"
						}
					}
				},
				{
					"name": "Get Mobile Device Access Effect",
					"value": "Get Mobile Device Access Effect",
					"action": "Get Mobile Device Access Effect",
					"description": "Simulates the effect of the mobile device access rules for the given attributes of a sample access event. Use this method to test the effects of the current set of mobile device access rules for the WorkMail organization for a particular user's attributes.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect"
						}
					}
				},
				{
					"name": "Get Mobile Device Access Override",
					"value": "Get Mobile Device Access Override",
					"action": "Get Mobile Device Access Override",
					"description": "Gets the mobile device access override for the given WorkMail organization, user, and device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride"
						}
					}
				},
				{
					"name": "List Access Control Rules",
					"value": "List Access Control Rules",
					"action": "List Access Control Rules",
					"description": "Lists the access control rules for the specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListAccessControlRules"
						}
					}
				},
				{
					"name": "List Aliases",
					"value": "List Aliases",
					"action": "List Aliases",
					"description": "Creates a paginated call to list the aliases associated with a given entity.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListAliases"
						}
					}
				},
				{
					"name": "List Availability Configurations",
					"value": "List Availability Configurations",
					"action": "List Availability Configurations",
					"description": "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations"
						}
					}
				},
				{
					"name": "List Group Members",
					"value": "List Group Members",
					"action": "List Group Members",
					"description": "Returns an overview of the members of a group. Users and groups can be members of a group.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListGroupMembers"
						}
					}
				},
				{
					"name": "List Groups",
					"value": "List Groups",
					"action": "List Groups",
					"description": "Returns summaries of the organization's groups.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListGroups"
						}
					}
				},
				{
					"name": "List Impersonation Roles",
					"value": "List Impersonation Roles",
					"action": "List Impersonation Roles",
					"description": "Lists all the impersonation roles for the given WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListImpersonationRoles"
						}
					}
				},
				{
					"name": "List Mail Domains",
					"value": "List Mail Domains",
					"action": "List Mail Domains",
					"description": "Lists the mail domains in a given WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListMailDomains"
						}
					}
				},
				{
					"name": "List Mailbox Export Jobs",
					"value": "List Mailbox Export Jobs",
					"action": "List Mailbox Export Jobs",
					"description": "Lists the mailbox export jobs started for the specified organization within the last seven days.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListMailboxExportJobs"
						}
					}
				},
				{
					"name": "List Mailbox Permissions",
					"value": "List Mailbox Permissions",
					"action": "List Mailbox Permissions",
					"description": "Lists the mailbox permissions associated with a user, group, or resource mailbox.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListMailboxPermissions"
						}
					}
				},
				{
					"name": "List Mobile Device Access Overrides",
					"value": "List Mobile Device Access Overrides",
					"action": "List Mobile Device Access Overrides",
					"description": "Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides"
						}
					}
				},
				{
					"name": "List Mobile Device Access Rules",
					"value": "List Mobile Device Access Rules",
					"action": "List Mobile Device Access Rules",
					"description": "Lists the mobile device access rules for the specified WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules"
						}
					}
				},
				{
					"name": "List Organizations",
					"value": "List Organizations",
					"action": "List Organizations",
					"description": "Returns summaries of the customer's organizations.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListOrganizations"
						}
					}
				},
				{
					"name": "List Resource Delegates",
					"value": "List Resource Delegates",
					"action": "List Resource Delegates",
					"description": "Lists the delegates associated with a resource. Users and groups can be resource delegates and answer requests on behalf of the resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListResourceDelegates"
						}
					}
				},
				{
					"name": "List Resources",
					"value": "List Resources",
					"action": "List Resources",
					"description": "Returns summaries of the organization's resources.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListResources"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists the tags applied to an WorkMail organization resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListTagsForResource"
						}
					}
				},
				{
					"name": "List Users",
					"value": "List Users",
					"action": "List Users",
					"description": "Returns summaries of the organization's users.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ListUsers"
						}
					}
				},
				{
					"name": "Put Access Control Rule",
					"value": "Put Access Control Rule",
					"action": "Put Access Control Rule",
					"description": "Adds a new access control rule for the specified organization. The rule allows or denies access to the organization for the specified IPv4 addresses, access protocol actions, user IDs and impersonation IDs. Adding a new rule with the same name as an existing rule replaces the older rule.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.PutAccessControlRule"
						}
					}
				},
				{
					"name": "Put Email Monitoring Configuration",
					"value": "Put Email Monitoring Configuration",
					"action": "Put Email Monitoring Configuration",
					"description": "Creates or updates the email monitoring configuration for a specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration"
						}
					}
				},
				{
					"name": "Put Inbound Dmarc Settings",
					"value": "Put Inbound Dmarc Settings",
					"action": "Put Inbound Dmarc Settings",
					"description": "Enables or disables a DMARC policy for a given organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.PutInboundDmarcSettings"
						}
					}
				},
				{
					"name": "Put Mailbox Permissions",
					"value": "Put Mailbox Permissions",
					"action": "Put Mailbox Permissions",
					"description": "Sets permissions for a user, group, or resource. This replaces any pre-existing permissions.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.PutMailboxPermissions"
						}
					}
				},
				{
					"name": "Put Mobile Device Access Override",
					"value": "Put Mobile Device Access Override",
					"action": "Put Mobile Device Access Override",
					"description": "Creates or updates a mobile device access override for the given WorkMail organization, user, and device.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride"
						}
					}
				},
				{
					"name": "Put Retention Policy",
					"value": "Put Retention Policy",
					"action": "Put Retention Policy",
					"description": "Puts a retention policy to the specified organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.PutRetentionPolicy"
						}
					}
				},
				{
					"name": "Register Mail Domain",
					"value": "Register Mail Domain",
					"action": "Register Mail Domain",
					"description": "Registers a new domain in WorkMail and SES, and configures it for use by WorkMail. Emails received by SES for this domain are routed to the specified WorkMail organization, and WorkMail has permanent permission to use the specified domain for sending your users' emails.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.RegisterMailDomain"
						}
					}
				},
				{
					"name": "Register To Work Mail",
					"value": "Register To Work Mail",
					"action": "Register To Work Mail",
					"description": "<p>Registers an existing and disabled user, group, or resource for WorkMail use by associating a mailbox and calendaring capabilities. It performs no change if the user, group, or resource is enabled and fails if the user, group, or resource is deleted. This operation results in the accumulation of costs. For more information, see <a href=\"https://aws.amazon.com/workmail/pricing\">Pricing</a>. The equivalent console functionality for this operation is <i>Enable</i>.</p> <p>Users can either be created by calling the <a>CreateUser</a> API operation or they can be synchronized from your directory. For more information, see <a>DeregisterFromWorkMail</a>.</p>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.RegisterToWorkMail"
						}
					}
				},
				{
					"name": "Reset Password",
					"value": "Reset Password",
					"action": "Reset Password",
					"description": "Allows the administrator to reset the password for a user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.ResetPassword"
						}
					}
				},
				{
					"name": "Start Mailbox Export Job",
					"value": "Start Mailbox Export Job",
					"action": "Start Mailbox Export Job",
					"description": "Starts a mailbox export job to export MIME-format email messages and calendar items from the specified mailbox to the specified Amazon Simple Storage Service (Amazon S3) bucket. For more information, see <a href=\"https://docs.aws.amazon.com/workmail/latest/adminguide/mail-export.html\">Exporting mailbox content</a> in the <i>WorkMail Administrator Guide</i>.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.StartMailboxExportJob"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Applies the specified tags to the specified WorkMailorganization resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.TagResource"
						}
					}
				},
				{
					"name": "Test Availability Configuration",
					"value": "Test Availability Configuration",
					"action": "Test Availability Configuration",
					"description": "<p>Performs a test on an availability provider to ensure that access is allowed. For EWS, it verifies the provided credentials can be used to successfully log in. For Lambda, it verifies that the Lambda function can be invoked and that the resource access policy was configured to deny anonymous access. An anonymous invocation is one done without providing either a <code>SourceArn</code> or <code>SourceAccount</code> header.</p> <note> <p>The request must contain either one provider definition (<code>EwsProvider</code> or <code>LambdaProvider</code>) or the <code>DomainName</code> parameter. If the <code>DomainName</code> parameter is provided, the configuration stored under the <code>DomainName</code> will be tested.</p> </note>",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Untags the specified tags from the specified WorkMail organization resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UntagResource"
						}
					}
				},
				{
					"name": "Update Availability Configuration",
					"value": "Update Availability Configuration",
					"action": "Update Availability Configuration",
					"description": "Updates an existing <code>AvailabilityConfiguration</code> for the given WorkMail organization and domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration"
						}
					}
				},
				{
					"name": "Update Default Mail Domain",
					"value": "Update Default Mail Domain",
					"action": "Update Default Mail Domain",
					"description": "Updates the default mail domain for an organization. The default mail domain is used by the WorkMail AWS Console to suggest an email address when enabling a mail user. You can only have one default domain.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain"
						}
					}
				},
				{
					"name": "Update Impersonation Role",
					"value": "Update Impersonation Role",
					"action": "Update Impersonation Role",
					"description": "Updates an impersonation role for the given WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdateImpersonationRole"
						}
					}
				},
				{
					"name": "Update Mailbox Quota",
					"value": "Update Mailbox Quota",
					"action": "Update Mailbox Quota",
					"description": "Updates a user's current mailbox quota for a specified organization and user.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdateMailboxQuota"
						}
					}
				},
				{
					"name": "Update Mobile Device Access Rule",
					"value": "Update Mobile Device Access Rule",
					"action": "Update Mobile Device Access Rule",
					"description": "Updates a mobile device access rule for the specified WorkMail organization.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule"
						}
					}
				},
				{
					"name": "Update Primary Email Address",
					"value": "Update Primary Email Address",
					"action": "Update Primary Email Address",
					"description": "Updates the primary email for a user, group, or resource. The current email is moved into the list of aliases (or swapped between an existing alias and the current primary email), and the email provided in the input is promoted as the primary.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress"
						}
					}
				},
				{
					"name": "Update Resource",
					"value": "Update Resource",
					"action": "Update Resource",
					"description": "Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/#X-Amz-Target=WorkMailService.UpdateResource"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.AssociateDelegateToResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Delegate To Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.AssociateDelegateToResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Associate Delegate To Resource",
					"value": "WorkMailService.AssociateDelegateToResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Delegate To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization under which the resource exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Delegate To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The resource for which members (users or groups) are associated.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Delegate To Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The member (user or group) to associate to the resource.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Delegate To Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Delegate To Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.AssociateMemberToGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Member To Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.AssociateMemberToGroup",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Associate Member To Group",
					"value": "WorkMailService.AssociateMemberToGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Member To Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization under which the group exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Member To Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The group to which the member (user or group) is associated.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Member To Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member ID",
			"name": "MemberId",
			"type": "string",
			"default": "",
			"description": "The member (user or group) to associate to the group.",
			"routing": {
				"send": {
					"property": "MemberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Member To Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Associate Member To Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.AssumeImpersonationRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.AssumeImpersonationRole",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Assume Impersonation Role",
					"value": "WorkMailService.AssumeImpersonationRole"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization under which the impersonation role will be assumed.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Impersonation Role ID",
			"name": "ImpersonationRoleId",
			"type": "string",
			"default": "",
			"description": "The impersonation role ID to assume.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Assume Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CancelMailboxExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CancelMailboxExportJob",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Cancel Mailbox Export Job",
					"value": "WorkMailService.CancelMailboxExportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token for the client request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The job ID.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateAlias",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Alias",
					"value": "WorkMailService.CreateAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization under which the member (user or group) exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The member (user or group) to which this alias is added.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias",
			"name": "Alias",
			"type": "string",
			"default": "",
			"description": "The alias to add to the member set.",
			"routing": {
				"send": {
					"property": "Alias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateAvailabilityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateAvailabilityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Availability Configuration",
					"value": "WorkMailService.CreateAvailabilityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "An idempotent token that ensures that an API request is executed only once.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be created.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain to which the provider applies.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Ews Provider",
			"name": "EwsProvider",
			"type": "json",
			"default": "{\n  \"EwsUsername\": {},\n  \"EwsPassword\": {}\n}",
			"description": "Exchange Web Services (EWS) availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.",
			"routing": {
				"send": {
					"property": "EwsProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Lambda Provider",
			"name": "LambdaProvider",
			"type": "json",
			"default": "{}",
			"description": "Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>.",
			"routing": {
				"send": {
					"property": "LambdaProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateGroup",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Group",
					"value": "WorkMailService.CreateGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization under which the group is to be created.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the group.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateImpersonationRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateImpersonationRole",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Impersonation Role",
					"value": "WorkMailService.CreateImpersonationRole"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token for the client request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization to create the new impersonation role within.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the new impersonation role.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "FULL_ACCESS",
			"description": "The impersonation role's type. The available impersonation role types are <code>READ_ONLY</code> or <code>FULL_ACCESS</code>.",
			"options": [
				{
					"name": "FULL ACCESS",
					"value": "FULL_ACCESS"
				},
				{
					"name": "READ ONLY",
					"value": "READ_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The description of the new impersonation role.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "Rules",
			"type": "json",
			"default": "[\n  {\n    \"Name\": {},\n    \"Description\": {},\n    \"Effect\": {},\n    \"TargetUsers\": {},\n    \"NotTargetUsers\": {}\n  }\n]",
			"description": "The list of rules for the impersonation role.",
			"routing": {
				"send": {
					"property": "Rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateMobileDeviceAccessRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateMobileDeviceAccessRule",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Mobile Device Access Rule",
					"value": "WorkMailService.CreateMobileDeviceAccessRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization under which the rule will be created.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token for the client request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The rule name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The rule description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Effect",
			"name": "Effect",
			"type": "options",
			"default": "ALLOW",
			"description": "The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.",
			"options": [
				{
					"name": "ALLOW",
					"value": "ALLOW"
				},
				{
					"name": "DENY",
					"value": "DENY"
				}
			],
			"routing": {
				"send": {
					"property": "Effect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device Types",
			"name": "DeviceTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device types that the rule will match.",
			"routing": {
				"send": {
					"property": "DeviceTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device Types",
			"name": "NotDeviceTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device types that the rule <b>will not</b> match. All other device types will match.",
			"routing": {
				"send": {
					"property": "NotDeviceTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device Models",
			"name": "DeviceModels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device models that the rule will match.",
			"routing": {
				"send": {
					"property": "DeviceModels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device Models",
			"name": "NotDeviceModels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device models that the rule <b>will not</b> match. All other device models will match.",
			"routing": {
				"send": {
					"property": "NotDeviceModels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device Operating Systems",
			"name": "DeviceOperatingSystems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device operating systems that the rule will match.",
			"routing": {
				"send": {
					"property": "DeviceOperatingSystems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device Operating Systems",
			"name": "NotDeviceOperatingSystems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device operating systems that the rule <b>will not</b> match. All other device operating systems will match.",
			"routing": {
				"send": {
					"property": "NotDeviceOperatingSystems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device User Agents",
			"name": "DeviceUserAgents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device user agents that the rule will match.",
			"routing": {
				"send": {
					"property": "DeviceUserAgents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device User Agents",
			"name": "NotDeviceUserAgents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device user agents that the rule <b>will not</b> match. All other device user agents will match.",
			"routing": {
				"send": {
					"property": "NotDeviceUserAgents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateOrganization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateOrganization",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Organization",
					"value": "WorkMailService.CreateOrganization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "Directory ID",
			"name": "DirectoryId",
			"type": "string",
			"default": "",
			"description": "The AWS Directory Service directory ID.",
			"routing": {
				"send": {
					"property": "DirectoryId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias",
			"name": "Alias",
			"type": "string",
			"default": "",
			"description": "The organization alias.",
			"routing": {
				"send": {
					"property": "Alias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token associated with the request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "Domains",
			"name": "Domains",
			"type": "json",
			"default": "[\n  {\n    \"HostedZoneId\": {}\n  }\n]",
			"description": "The email domains to associate with the organization.",
			"routing": {
				"send": {
					"property": "Domains",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "Kms Key Arn",
			"name": "KmsKeyArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of a customer managed key from AWS KMS.",
			"routing": {
				"send": {
					"property": "KmsKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "Enable Interoperability",
			"name": "EnableInteroperability",
			"type": "boolean",
			"default": true,
			"description": "When <code>true</code>, allows organization interoperability between WorkMail and Microsoft Exchange. If <code>true</code>, you must include a AD Connector directory ID in the request.",
			"routing": {
				"send": {
					"property": "EnableInteroperability",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Organization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create Resource",
					"value": "WorkMailService.CreateResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier associated with the organization for which the resource is created.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the new resource.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "ROOM",
			"description": "The type of the new resource. The available types are <code>equipment</code> and <code>room</code>.",
			"options": [
				{
					"name": "ROOM",
					"value": "ROOM"
				},
				{
					"name": "EQUIPMENT",
					"value": "EQUIPMENT"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.CreateUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.CreateUser",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Create User",
					"value": "WorkMailService.CreateUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier of the organization for which the user is created.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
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
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name for the new user. WorkMail directory user names have a maximum length of 64. All others have a maximum length of 20.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Display Name",
			"name": "DisplayName",
			"type": "string",
			"default": "",
			"description": "The display name for the new user.",
			"routing": {
				"send": {
					"property": "DisplayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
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
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The password for the new user.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteAccessControlRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteAccessControlRule",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Access Control Rule",
					"value": "WorkMailService.DeleteAccessControlRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Access Control Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Access Control Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the access control rule.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteAlias",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteAlias",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Alias",
					"value": "WorkMailService.DeleteAlias"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the user exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier for the member (user or group) from which to have the aliases removed.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Alias",
			"name": "Alias",
			"type": "string",
			"default": "",
			"description": "The aliases to be removed from the user's set of aliases. Duplicate entries in the list are collapsed into single entries (the list is transformed into a set).",
			"routing": {
				"send": {
					"property": "Alias",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteAvailabilityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteAvailabilityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Availability Configuration",
					"value": "WorkMailService.DeleteAvailabilityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be deleted.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain for which the <code>AvailabilityConfiguration</code> will be deleted.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteEmailMonitoringConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteEmailMonitoringConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Email Monitoring Configuration",
					"value": "WorkMailService.DeleteEmailMonitoringConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The ID of the organization from which the email monitoring configuration is deleted.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteGroup",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Group",
					"value": "WorkMailService.DeleteGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization that contains the group.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier of the group to be deleted.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteImpersonationRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteImpersonationRole",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Impersonation Role",
					"value": "WorkMailService.DeleteImpersonationRole"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization from which to delete the impersonation role.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Impersonation Role ID",
			"name": "ImpersonationRoleId",
			"type": "string",
			"default": "",
			"description": "The ID of the impersonation role to delete.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteMailboxPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteMailboxPermissions",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Mailbox Permissions",
					"value": "WorkMailService.DeleteMailboxPermissions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier of the organization under which the member (user or group) exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier of the member (user or group) that owns the mailbox.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Grantee ID",
			"name": "GranteeId",
			"type": "string",
			"default": "",
			"description": "The identifier of the member (user or group) for which to delete granted permissions.",
			"routing": {
				"send": {
					"property": "GranteeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessOverride",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteMobileDeviceAccessOverride",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Mobile Device Access Override",
					"value": "WorkMailService.DeleteMobileDeviceAccessOverride"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the access override will be deleted.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "<p>The WorkMail user for which you want to delete the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device ID",
			"name": "DeviceId",
			"type": "string",
			"default": "",
			"description": "The mobile device for which you delete the override. <code>DeviceId</code> is case insensitive.",
			"routing": {
				"send": {
					"property": "DeviceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteMobileDeviceAccessRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteMobileDeviceAccessRule",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Mobile Device Access Rule",
					"value": "WorkMailService.DeleteMobileDeviceAccessRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization under which the rule will be deleted.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mobile Device Access Rule ID",
			"name": "MobileDeviceAccessRuleId",
			"type": "string",
			"default": "",
			"description": "The identifier of the rule to be deleted.",
			"routing": {
				"send": {
					"property": "MobileDeviceAccessRuleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteOrganization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Organization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteOrganization",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Organization",
					"value": "WorkMailService.DeleteOrganization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Organization"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token associated with the request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Organization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Organization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Delete Directory",
			"name": "DeleteDirectory",
			"type": "boolean",
			"default": true,
			"description": "If true, deletes the AWS Directory Service directory associated with the organization.",
			"routing": {
				"send": {
					"property": "DeleteDirectory",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Organization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Organization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Resource",
					"value": "WorkMailService.DeleteResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier associated with the organization from which the resource is deleted.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the resource to be deleted.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteRetentionPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteRetentionPolicy",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete Retention Policy",
					"value": "WorkMailService.DeleteRetentionPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Retention Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Retention Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The retention policy ID.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeleteUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeleteUser",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Delete User",
					"value": "WorkMailService.DeleteUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization that contains the user to be deleted.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user to be deleted.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeregisterFromWorkMail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister From Work Mail"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeregisterFromWorkMail",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Deregister From Work Mail",
					"value": "WorkMailService.DeregisterFromWorkMail"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister From Work Mail"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the WorkMail entity exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister From Work Mail"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier for the member (user or group) to be updated.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister From Work Mail"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister From Work Mail"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DeregisterMailDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DeregisterMailDomain",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Deregister Mail Domain",
					"value": "WorkMailService.DeregisterMailDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the domain will be deregistered.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain to deregister in WorkMail and SES.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Deregister Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeEmailMonitoringConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeEmailMonitoringConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe Email Monitoring Configuration",
					"value": "WorkMailService.DescribeEmailMonitoringConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The ID of the organization for which the email monitoring configuration is described.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeGroup",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe Group",
					"value": "WorkMailService.DescribeGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the group exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for the group to be described.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeInboundDmarcSettings",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe Inbound Dmarc Settings",
					"value": "WorkMailService.DescribeInboundDmarcSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "Lists the ID of the given organization.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeMailboxExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeMailboxExportJob",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe Mailbox Export Job",
					"value": "WorkMailService.DescribeMailboxExportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Job ID",
			"name": "JobId",
			"type": "string",
			"default": "",
			"description": "The mailbox export job ID.",
			"routing": {
				"send": {
					"property": "JobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeOrganization",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Organization"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeOrganization",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe Organization",
					"value": "WorkMailService.DescribeOrganization"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Organization"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization to be described.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Organization"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Organization"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe Resource",
					"value": "WorkMailService.DescribeResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier associated with the organization for which the resource is described.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the resource to be described.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DescribeUser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DescribeUser",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Describe User",
					"value": "WorkMailService.DescribeUser"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the user exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier for the user to be described.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe User"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DisassociateDelegateFromResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Delegate From Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DisassociateDelegateFromResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Disassociate Delegate From Resource",
					"value": "WorkMailService.DisassociateDelegateFromResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Delegate From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the resource exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Delegate From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the resource from which delegates' set members are removed. ",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Delegate From Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier for the member (user, group) to be removed from the resource's delegates.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Delegate From Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Delegate From Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.DisassociateMemberFromGroup",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Member From Group"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.DisassociateMemberFromGroup",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Disassociate Member From Group",
					"value": "WorkMailService.DisassociateMemberFromGroup"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Member From Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the group exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Member From Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for the group from which members are removed.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Member From Group"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Member ID",
			"name": "MemberId",
			"type": "string",
			"default": "",
			"description": "The identifier for the member to be removed to the group.",
			"routing": {
				"send": {
					"property": "MemberId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Member From Group"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Disassociate Member From Group"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetAccessControlEffect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetAccessControlEffect",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Access Control Effect",
					"value": "WorkMailService.GetAccessControlEffect"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Ip Address",
			"name": "IpAddress",
			"type": "string",
			"default": "",
			"description": "The IPv4 address.",
			"routing": {
				"send": {
					"property": "IpAddress",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Action",
			"name": "Action",
			"type": "string",
			"default": "",
			"description": "The access protocol action. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.",
			"routing": {
				"send": {
					"property": "Action",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The user ID.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"displayName": "Impersonation Role ID",
			"name": "ImpersonationRoleId",
			"type": "string",
			"default": "",
			"description": "The impersonation role ID.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Access Control Effect"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetDefaultRetentionPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Default Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetDefaultRetentionPolicy",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Default Retention Policy",
					"value": "WorkMailService.GetDefaultRetentionPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Default Retention Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Default Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Default Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetImpersonationRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetImpersonationRole",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Impersonation Role",
					"value": "WorkMailService.GetImpersonationRole"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization from which to retrieve the impersonation role.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Impersonation Role ID",
			"name": "ImpersonationRoleId",
			"type": "string",
			"default": "",
			"description": "The impersonation role ID to retrieve.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetImpersonationRoleEffect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role Effect"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetImpersonationRoleEffect",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Impersonation Role Effect",
					"value": "WorkMailService.GetImpersonationRoleEffect"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization where the impersonation role is defined.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Impersonation Role ID",
			"name": "ImpersonationRoleId",
			"type": "string",
			"default": "",
			"description": "The impersonation role ID to test.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target User",
			"name": "TargetUser",
			"type": "string",
			"default": "",
			"description": "<p>The WorkMail organization user chosen to test the impersonation role. The following identity formats are available:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "TargetUser",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role Effect"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Impersonation Role Effect"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetMailDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetMailDomain",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Mail Domain",
					"value": "WorkMailService.GetMailDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the domain is retrieved.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain from which you want to retrieve details.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetMailboxDetails",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mailbox Details"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetMailboxDetails",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Mailbox Details",
					"value": "WorkMailService.GetMailboxDetails"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mailbox Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization that contains the user whose mailbox details are being requested.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mailbox Details"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier for the user whose mailbox details are being requested.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mailbox Details"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mailbox Details"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetMobileDeviceAccessEffect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetMobileDeviceAccessEffect",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Mobile Device Access Effect",
					"value": "WorkMailService.GetMobileDeviceAccessEffect"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization to simulate the access effect for.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "Device Type",
			"name": "DeviceType",
			"type": "string",
			"default": "",
			"description": "Device type the simulated user will report.",
			"routing": {
				"send": {
					"property": "DeviceType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "Device Model",
			"name": "DeviceModel",
			"type": "string",
			"default": "",
			"description": "Device model the simulated user will report.",
			"routing": {
				"send": {
					"property": "DeviceModel",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "Device Operating System",
			"name": "DeviceOperatingSystem",
			"type": "string",
			"default": "",
			"description": "Device operating system the simulated user will report.",
			"routing": {
				"send": {
					"property": "DeviceOperatingSystem",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "Device User Agent",
			"name": "DeviceUserAgent",
			"type": "string",
			"default": "",
			"description": "Device user agent the simulated user will report.",
			"routing": {
				"send": {
					"property": "DeviceUserAgent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Effect"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.GetMobileDeviceAccessOverride",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.GetMobileDeviceAccessOverride",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Get Mobile Device Access Override",
					"value": "WorkMailService.GetMobileDeviceAccessOverride"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization to which you want to apply the override.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "<p>Identifies the WorkMail user for the override. Accepts the following types of user identities: </p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device ID",
			"name": "DeviceId",
			"type": "string",
			"default": "",
			"description": "The mobile device to which the override applies. <code>DeviceId</code> is case insensitive.",
			"routing": {
				"send": {
					"property": "DeviceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListAccessControlRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Access Control Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListAccessControlRules",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Access Control Rules",
					"value": "WorkMailService.ListAccessControlRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Access Control Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Access Control Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Access Control Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListAliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListAliases",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Aliases",
					"value": "WorkMailService.ListAliases"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the entity exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier for the entity for which to list the aliases.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Aliases"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListAvailabilityConfigurations",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Availability Configurations",
					"value": "WorkMailService.ListAvailabilityConfigurations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not require a token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Availability Configurations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListGroupMembers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListGroupMembers",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Group Members",
					"value": "WorkMailService.ListGroupMembers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the group exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Group ID",
			"name": "GroupId",
			"type": "string",
			"default": "",
			"description": "The identifier for the group to which the members (users or groups) are associated.",
			"routing": {
				"send": {
					"property": "GroupId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": " The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Group Members"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListGroups",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListGroups",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Groups",
					"value": "WorkMailService.ListGroups"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the groups exist.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Groups"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListImpersonationRoles",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListImpersonationRoles",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Impersonation Roles",
					"value": "WorkMailService.ListImpersonationRoles"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization to which the listed impersonation roles belong.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token used to retrieve the next page of results. The first call doesn't require a token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results returned in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Impersonation Roles"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListMailDomains",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListMailDomains",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Mail Domains",
					"value": "WorkMailService.ListMailDomains"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which to list domains.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not require a token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mail Domains"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListMailboxExportJobs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListMailboxExportJobs",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Mailbox Export Jobs",
					"value": "WorkMailService.ListMailboxExportJobs"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Export Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListMailboxPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListMailboxPermissions",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Mailbox Permissions",
					"value": "WorkMailService.ListMailboxPermissions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier of the organization under which the user, group, or resource exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user, group, or resource for which to list mailbox permissions.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListMobileDeviceAccessOverrides",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Mobile Device Access Overrides",
					"value": "WorkMailService.ListMobileDeviceAccessOverrides"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization under which to list mobile device access overrides.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "Device ID",
			"name": "DeviceId",
			"type": "string",
			"default": "",
			"description": "The mobile device to which the access override applies.",
			"routing": {
				"send": {
					"property": "DeviceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not require a token.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Overrides"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Rules"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListMobileDeviceAccessRules",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Mobile Device Access Rules",
					"value": "WorkMailService.ListMobileDeviceAccessRules"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Rules"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which to list the rules.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Rules"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Mobile Device Access Rules"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListOrganizations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListOrganizations",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Organizations",
					"value": "WorkMailService.ListOrganizations"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Organizations"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListResourceDelegates",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListResourceDelegates",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Resource Delegates",
					"value": "WorkMailService.ListResourceDelegates"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization that contains the resource for which delegates are listed.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier for the resource whose delegates are listed.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token used to paginate through the delegates associated with a resource.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The number of maximum results in a page.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resource Delegates"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListResources",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListResources",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Resources",
					"value": "WorkMailService.ListResources"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the resources exist.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Resources"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListTagsForResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListTagsForResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Tags For Resource",
					"value": "WorkMailService.ListTagsForResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ListUsers",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ListUsers",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service List Users",
					"value": "WorkMailService.ListUsers"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the users exist.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"type": "string",
			"default": "",
			"description": "The token to use to retrieve the next page of results. The first call does not contain any tokens.",
			"routing": {
				"send": {
					"property": "NextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results to return in a single call.",
			"routing": {
				"send": {
					"property": "MaxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Users"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.PutAccessControlRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.PutAccessControlRule",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Put Access Control Rule",
					"value": "WorkMailService.PutAccessControlRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The rule name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Effect",
			"name": "Effect",
			"type": "options",
			"default": "ALLOW",
			"description": "The rule effect.",
			"options": [
				{
					"name": "ALLOW",
					"value": "ALLOW"
				},
				{
					"name": "DENY",
					"value": "DENY"
				}
			],
			"routing": {
				"send": {
					"property": "Effect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The rule description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Ip Ranges",
			"name": "IpRanges",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "IPv4 CIDR ranges to include in the rule.",
			"routing": {
				"send": {
					"property": "IpRanges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Ip Ranges",
			"name": "NotIpRanges",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "IPv4 CIDR ranges to exclude from the rule.",
			"routing": {
				"send": {
					"property": "NotIpRanges",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Actions",
			"name": "Actions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Access protocol actions to include in the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.",
			"routing": {
				"send": {
					"property": "Actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Actions",
			"name": "NotActions",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Access protocol actions to exclude from the rule. Valid values include <code>ActiveSync</code>, <code>AutoDiscover</code>, <code>EWS</code>, <code>IMAP</code>, <code>SMTP</code>, <code>WindowsOutlook</code>, and <code>WebMail</code>.",
			"routing": {
				"send": {
					"property": "NotActions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "User Ids",
			"name": "UserIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "User IDs to include in the rule.",
			"routing": {
				"send": {
					"property": "UserIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Not User Ids",
			"name": "NotUserIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "User IDs to exclude from the rule.",
			"routing": {
				"send": {
					"property": "NotUserIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier of the organization.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Impersonation Role Ids",
			"name": "ImpersonationRoleIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Impersonation role IDs to include in the rule.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Impersonation Role Ids",
			"name": "NotImpersonationRoleIds",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Impersonation role IDs to exclude from the rule.",
			"routing": {
				"send": {
					"property": "NotImpersonationRoleIds",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Access Control Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.PutEmailMonitoringConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.PutEmailMonitoringConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Put Email Monitoring Configuration",
					"value": "WorkMailService.PutEmailMonitoringConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The ID of the organization for which the email monitoring configuration is set.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the IAM Role associated with the email monitoring configuration.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Log Group Arn",
			"name": "LogGroupArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the CloudWatch Log group associated with the email monitoring configuration.",
			"routing": {
				"send": {
					"property": "LogGroupArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Email Monitoring Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.PutInboundDmarcSettings",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.PutInboundDmarcSettings",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Put Inbound Dmarc Settings",
					"value": "WorkMailService.PutInboundDmarcSettings"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The ID of the organization that you are applying the DMARC policy to.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Enforced",
			"name": "Enforced",
			"type": "boolean",
			"default": true,
			"description": "Enforces or suspends a policy after it's applied.",
			"routing": {
				"send": {
					"property": "Enforced",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Inbound Dmarc Settings"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.PutMailboxPermissions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.PutMailboxPermissions",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Put Mailbox Permissions",
					"value": "WorkMailService.PutMailboxPermissions"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier of the organization under which the user, group, or resource exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user, group, or resource for which to update mailbox permissions.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Grantee ID",
			"name": "GranteeId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user, group, or resource to which to grant the permissions.",
			"routing": {
				"send": {
					"property": "GranteeId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Permission Values",
			"name": "PermissionValues",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The permissions granted to the grantee. SEND_AS allows the grantee to send email as the owner of the mailbox (the grantee is not mentioned on these emails). SEND_ON_BEHALF allows the grantee to send email on behalf of the owner of the mailbox (the grantee is not mentioned as the physical sender of these emails). FULL_ACCESS allows the grantee full access to the mailbox, irrespective of other folder-level permissions set on the mailbox.",
			"routing": {
				"send": {
					"property": "PermissionValues",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mailbox Permissions"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.PutMobileDeviceAccessOverride",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.PutMobileDeviceAccessOverride",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Put Mobile Device Access Override",
					"value": "WorkMailService.PutMobileDeviceAccessOverride"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "Identifies the WorkMail organization for which you create the override.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "<p>The WorkMail user for which you create the override. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Device ID",
			"name": "DeviceId",
			"type": "string",
			"default": "",
			"description": "The mobile device for which you create the override. <code>DeviceId</code> is case insensitive.",
			"routing": {
				"send": {
					"property": "DeviceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Effect",
			"name": "Effect",
			"type": "options",
			"default": "ALLOW",
			"description": "The effect of the override, <code>ALLOW</code> or <code>DENY</code>.",
			"options": [
				{
					"name": "ALLOW",
					"value": "ALLOW"
				},
				{
					"name": "DENY",
					"value": "DENY"
				}
			],
			"routing": {
				"send": {
					"property": "Effect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "A description of the override.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Mobile Device Access Override"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.PutRetentionPolicy",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.PutRetentionPolicy",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Put Retention Policy",
					"value": "WorkMailService.PutRetentionPolicy"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization ID.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "ID",
			"name": "Id",
			"type": "string",
			"default": "",
			"description": "The retention policy ID.",
			"routing": {
				"send": {
					"property": "Id",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The retention policy name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The retention policy description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Folder Configurations",
			"name": "FolderConfigurations",
			"type": "json",
			"default": "[\n  {\n    \"Action\": {},\n    \"Period\": {}\n  }\n]",
			"description": "The retention policy folder configurations.",
			"routing": {
				"send": {
					"property": "FolderConfigurations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Retention Policy"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.RegisterMailDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.RegisterMailDomain",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Register Mail Domain",
					"value": "WorkMailService.RegisterMailDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "Idempotency token used when retrying requests.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization under which you're creating the domain.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The name of the mail domain to create in WorkMail and SES.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.RegisterToWorkMail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register To Work Mail"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.RegisterToWorkMail",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Register To Work Mail",
					"value": "WorkMailService.RegisterToWorkMail"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register To Work Mail"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization under which the user, group, or resource exists.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register To Work Mail"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier for the user, group, or resource to be updated.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register To Work Mail"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "Email",
			"type": "string",
			"default": "",
			"description": "The email for the user, group, or resource to be updated.",
			"routing": {
				"send": {
					"property": "Email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register To Work Mail"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Register To Work Mail"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.ResetPassword",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Password"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.ResetPassword",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Reset Password",
					"value": "WorkMailService.ResetPassword"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier of the organization that contains the user for which the password is reset.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user for whom the password is reset.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Password"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Password",
			"name": "Password",
			"type": "string",
			"default": "",
			"description": "The new password for the user.",
			"routing": {
				"send": {
					"property": "Password",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Password"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Reset Password"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.StartMailboxExportJob",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.StartMailboxExportJob",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Start Mailbox Export Job",
					"value": "WorkMailService.StartMailboxExportJob"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Client Token",
			"name": "ClientToken",
			"type": "string",
			"default": "",
			"description": "The idempotency token for the client request.",
			"routing": {
				"send": {
					"property": "ClientToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier associated with the organization.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The identifier of the user or resource associated with the mailbox.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The mailbox export job description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Role Arn",
			"name": "RoleArn",
			"type": "string",
			"default": "",
			"description": "The ARN of the AWS Identity and Access Management (IAM) role that grants write permission to the S3 bucket.",
			"routing": {
				"send": {
					"property": "RoleArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Kms Key Arn",
			"name": "KmsKeyArn",
			"type": "string",
			"default": "",
			"description": "The Amazon Resource Name (ARN) of the symmetric AWS Key Management Service (AWS KMS) key that encrypts the exported mailbox content.",
			"routing": {
				"send": {
					"property": "KmsKeyArn",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "S 3 Bucket Name",
			"name": "S3BucketName",
			"type": "string",
			"default": "",
			"description": "The name of the S3 bucket.",
			"routing": {
				"send": {
					"property": "S3BucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "S 3 Prefix",
			"name": "S3Prefix",
			"type": "string",
			"default": "",
			"description": "The S3 bucket prefix.",
			"routing": {
				"send": {
					"property": "S3Prefix",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Mailbox Export Job"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.TagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.TagResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Tag Resource",
					"value": "WorkMailService.TagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "Tags",
			"type": "json",
			"default": "[\n  {\n    \"Value\": {}\n  }\n]",
			"description": "The tag key-value pairs.",
			"routing": {
				"send": {
					"property": "Tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.TestAvailabilityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.TestAvailabilityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Test Availability Configuration",
					"value": "WorkMailService.TestAvailabilityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization where the availability provider will be tested.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain to which the provider applies. If this field is provided, a stored availability provider associated to this domain name will be tested.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Ews Provider",
			"name": "EwsProvider",
			"type": "json",
			"default": "{\n  \"EwsUsername\": {},\n  \"EwsPassword\": {}\n}",
			"description": "Describes an EWS based availability provider. This is only used as input to the service.",
			"routing": {
				"send": {
					"property": "EwsProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Lambda Provider",
			"name": "LambdaProvider",
			"type": "json",
			"default": "{}",
			"description": "Describes a Lambda based availability provider.",
			"routing": {
				"send": {
					"property": "LambdaProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Test Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UntagResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UntagResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Untag Resource",
					"value": "WorkMailService.UntagResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ARN",
			"name": "ResourceARN",
			"type": "string",
			"default": "",
			"description": "The resource ARN.",
			"routing": {
				"send": {
					"property": "ResourceARN",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tag Keys",
			"name": "TagKeys",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The tag keys.",
			"routing": {
				"send": {
					"property": "TagKeys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdateAvailabilityConfiguration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdateAvailabilityConfiguration",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Availability Configuration",
					"value": "WorkMailService.UpdateAvailabilityConfiguration"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which the <code>AvailabilityConfiguration</code> will be updated.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain to which the provider applies the availability configuration.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Ews Provider",
			"name": "EwsProvider",
			"type": "json",
			"default": "{\n  \"EwsUsername\": {},\n  \"EwsPassword\": {}\n}",
			"description": "The EWS availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.",
			"routing": {
				"send": {
					"property": "EwsProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Lambda Provider",
			"name": "LambdaProvider",
			"type": "json",
			"default": "{}",
			"description": "The Lambda availability provider definition. The request must contain exactly one provider definition, either <code>EwsProvider</code> or <code>LambdaProvider</code>. The previously stored provider will be overridden by the one provided.",
			"routing": {
				"send": {
					"property": "LambdaProvider",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Availability Configuration"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdateDefaultMailDomain",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdateDefaultMailDomain",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Default Mail Domain",
					"value": "WorkMailService.UpdateDefaultMailDomain"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization for which to list domains.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Mail Domain"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Domain Name",
			"name": "DomainName",
			"type": "string",
			"default": "",
			"description": "The domain name that will become the default domain.",
			"routing": {
				"send": {
					"property": "DomainName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Default Mail Domain"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdateImpersonationRole",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdateImpersonationRole",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Impersonation Role",
					"value": "WorkMailService.UpdateImpersonationRole"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization that contains the impersonation role to update.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Impersonation Role ID",
			"name": "ImpersonationRoleId",
			"type": "string",
			"default": "",
			"description": "The ID of the impersonation role to update.",
			"routing": {
				"send": {
					"property": "ImpersonationRoleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The updated impersonation role name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Type",
			"name": "Type",
			"type": "options",
			"default": "FULL_ACCESS",
			"description": "The updated impersonation role type.",
			"options": [
				{
					"name": "FULL ACCESS",
					"value": "FULL_ACCESS"
				},
				{
					"name": "READ ONLY",
					"value": "READ_ONLY"
				}
			],
			"routing": {
				"send": {
					"property": "Type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The updated impersonation role description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Rules",
			"name": "Rules",
			"type": "json",
			"default": "[\n  {\n    \"Name\": {},\n    \"Description\": {},\n    \"Effect\": {},\n    \"TargetUsers\": {},\n    \"NotTargetUsers\": {}\n  }\n]",
			"description": "The updated list of rules.",
			"routing": {
				"send": {
					"property": "Rules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Impersonation Role"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdateMailboxQuota",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mailbox Quota"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdateMailboxQuota",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Mailbox Quota",
					"value": "WorkMailService.UpdateMailboxQuota"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mailbox Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier for the organization that contains the user for whom to update the mailbox quota.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mailbox Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User ID",
			"name": "UserId",
			"type": "string",
			"default": "",
			"description": "The identifer for the user for whom to update the mailbox quota.",
			"routing": {
				"send": {
					"property": "UserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mailbox Quota"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mailbox Quota",
			"name": "MailboxQuota",
			"type": "number",
			"default": 0,
			"description": "The updated mailbox quota, in MB, for the specified user.",
			"routing": {
				"send": {
					"property": "MailboxQuota",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mailbox Quota"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mailbox Quota"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdateMobileDeviceAccessRule",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdateMobileDeviceAccessRule",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Mobile Device Access Rule",
					"value": "WorkMailService.UpdateMobileDeviceAccessRule"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The WorkMail organization under which the rule will be updated.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Mobile Device Access Rule ID",
			"name": "MobileDeviceAccessRuleId",
			"type": "string",
			"default": "",
			"description": "The identifier of the rule to be updated.",
			"routing": {
				"send": {
					"property": "MobileDeviceAccessRuleId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The updated rule name.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "Description",
			"type": "string",
			"default": "",
			"description": "The updated rule description.",
			"routing": {
				"send": {
					"property": "Description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Effect",
			"name": "Effect",
			"type": "options",
			"default": "ALLOW",
			"description": "The effect of the rule when it matches. Allowed values are <code>ALLOW</code> or <code>DENY</code>.",
			"options": [
				{
					"name": "ALLOW",
					"value": "ALLOW"
				},
				{
					"name": "DENY",
					"value": "DENY"
				}
			],
			"routing": {
				"send": {
					"property": "Effect",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device Types",
			"name": "DeviceTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device types that the updated rule will match.",
			"routing": {
				"send": {
					"property": "DeviceTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device Types",
			"name": "NotDeviceTypes",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device types that the updated rule <b>will not</b> match. All other device types will match.",
			"routing": {
				"send": {
					"property": "NotDeviceTypes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device Models",
			"name": "DeviceModels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device models that the updated rule will match.",
			"routing": {
				"send": {
					"property": "DeviceModels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device Models",
			"name": "NotDeviceModels",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device models that the updated rule <b>will not</b> match. All other device models will match.",
			"routing": {
				"send": {
					"property": "NotDeviceModels",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device Operating Systems",
			"name": "DeviceOperatingSystems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device operating systems that the updated rule will match.",
			"routing": {
				"send": {
					"property": "DeviceOperatingSystems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device Operating Systems",
			"name": "NotDeviceOperatingSystems",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "Device operating systems that the updated rule <b>will not</b> match. All other device operating systems will match.",
			"routing": {
				"send": {
					"property": "NotDeviceOperatingSystems",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Device User Agents",
			"name": "DeviceUserAgents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "User agents that the updated rule will match.",
			"routing": {
				"send": {
					"property": "DeviceUserAgents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Not Device User Agents",
			"name": "NotDeviceUserAgents",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "User agents that the updated rule <b>will not</b> match. All other user agents will match.",
			"routing": {
				"send": {
					"property": "NotDeviceUserAgents",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Mobile Device Access Rule"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdatePrimaryEmailAddress",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Primary Email Address"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdatePrimaryEmailAddress",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Primary Email Address",
					"value": "WorkMailService.UpdatePrimaryEmailAddress"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Primary Email Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The organization that contains the user, group, or resource to update.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Primary Email Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Entity ID",
			"name": "EntityId",
			"type": "string",
			"default": "",
			"description": "The user, group, or resource to update.",
			"routing": {
				"send": {
					"property": "EntityId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Primary Email Address"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Email",
			"name": "Email",
			"type": "string",
			"default": "",
			"description": "The value of the email to be updated as primary.",
			"routing": {
				"send": {
					"property": "Email",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Primary Email Address"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Primary Email Address"
					]
				}
			}
		},
		{
			"displayName": "POST /#X-Amz-Target=WorkMailService.UpdateResource",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "X Amz Target",
			"name": "X-Amz-Target",
			"required": true,
			"default": "WorkMailService.UpdateResource",
			"type": "options",
			"options": [
				{
					"name": "Work Mail Service Update Resource",
					"value": "WorkMailService.UpdateResource"
				}
			],
			"routing": {
				"request": {
					"headers": {
						"X-Amz-Target": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Organization ID",
			"name": "OrganizationId",
			"type": "string",
			"default": "",
			"description": "The identifier associated with the organization for which the resource is updated.",
			"routing": {
				"send": {
					"property": "OrganizationId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource ID",
			"name": "ResourceId",
			"type": "string",
			"default": "",
			"description": "The identifier of the resource to be updated.",
			"routing": {
				"send": {
					"property": "ResourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Name",
			"name": "Name",
			"type": "string",
			"default": "",
			"description": "The name of the resource to be updated.",
			"routing": {
				"send": {
					"property": "Name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Booking Options",
			"name": "BookingOptions",
			"type": "json",
			"default": "{\n  \"AutoDeclineRecurringRequests\": {},\n  \"AutoDeclineConflictingRequests\": {}\n}",
			"description": "The resource's booking options to be updated.",
			"routing": {
				"send": {
					"property": "BookingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Resource"
					]
				}
			}
		},
];
