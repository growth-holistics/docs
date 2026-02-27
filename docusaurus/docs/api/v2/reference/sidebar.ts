import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebar: SidebarsConfig = {
  apisidebar: [
    {
      type: "doc",
      id: "api/v2/reference/holistics-api",
    },
    {
      type: "category",
      label: "Jobs",
      link: {
        type: "doc",
        id: "api/v2/reference/jobs",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/jobs-list",
          label: "List Jobs",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/jobs-get",
          label: "Get a Job",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/jobs-get-logs",
          label: "Get Job's logs",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/jobs-get-result",
          label: "Get Job result",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/job-queues-list",
          label: "List Job's queues",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Development",
      link: {
        type: "doc",
        id: "api/v2/reference/development",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/aml-studio-projects-submit-deploy",
          label: "Publish the AML Project to Production",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/aml-studio-projects-submit-validate",
          label: "Validate AML Project",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Dashboards",
      link: {
        type: "doc",
        id: "api/v2/reference/dashboards",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/dashboards-list",
          label: "List Dashboards",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboards-get",
          label: "Get a Dashboard",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboards-delete",
          label: "Delete a Dashboard",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboards-build-url",
          label: "Build a Dashboard URL with preset filter states",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboards-submit-preload",
          label: "Preload a Dashboard",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboards-list-metadata",
          label: "List all dashboards metadata",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboards-clone-canvas-dashboard",
          label: "Clone a canvas dashboard",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Dashboard Widgets",
      link: {
        type: "doc",
        id: "api/v2/reference/dashboard-widgets",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/dashboard-widgets-get",
          label: "Get a Dashboard Widget",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboard-widgets-delete",
          label: "Delete a Dashboard Widget",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/dashboard-widgets-submit-export",
          label: "Export a Dashboard Widget",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Data Schedules",
      link: {
        type: "doc",
        id: "api/v2/reference/data-schedules",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-list",
          label: "List Data Schedules",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-create",
          label: "Create a Data Schedule",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-get",
          label: "Get a Data Schedule",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-update",
          label: "Update a Data Schedule",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-delete",
          label: "Delete a Data Schedule",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-submit-execute-test",
          label: "Execute a Test Data Schedule",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-schedules-submit-execute",
          label: "Execute a Data Schedule",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Data Alerts",
      link: {
        type: "doc",
        id: "api/v2/reference/data-alerts",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-list",
          label: "List Data Alerts",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-create",
          label: "Create a Data Alert",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-get",
          label: "Get a Data Alert",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-update",
          label: "Update a Data Alert",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-delete",
          label: "Delete a Data Alert",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-submit-execute-test",
          label: "Execute a Test Data Alert",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-alerts-submit-execute",
          label: "Execute a Data Alert",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Exports",
      link: {
        type: "doc",
        id: "api/v2/reference/exports",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/exports-download",
          label: "Download an exported file",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Dependencies",
      link: {
        type: "doc",
        id: "api/v2/reference/dependencies",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/dependencies-downstream-dependencies",
          label: "Get object's downstream dependencies",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Users",
      link: {
        type: "doc",
        id: "api/v2/reference/users",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/users-list",
          label: "List Users",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-update",
          label: "Update a User",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-delete",
          label: "Delete a User (soft-delete)",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-invite",
          label: "Invite Users",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-restore",
          label: "Restore a Deleted User",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-resend-invite",
          label: "Resend invitation to User",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-revoke-authentication-token",
          label: "Revoke User API Key",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-check-holistics-user",
          label: "Check if email address is used",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/users-me",
          label: "Get currently authorized User",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Groups",
      link: {
        type: "doc",
        id: "api/v2/reference/groups",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/groups-list",
          label: "List Groups",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/groups-create",
          label: "Create a Group",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/groups-get",
          label: "Get a Group",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/groups-update",
          label: "Update a Group",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/groups-delete",
          label: "Delete a Group",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/groups-add-user",
          label: "Add a User to a Group",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/groups-remove-user",
          label: "Remove a User from a Group",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Data Model Persistences",
      link: {
        type: "doc",
        id: "api/v2/reference/data-model-persistences",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/data-model-persistences-validate-ddl",
          label: "Validate data model persistence custom DDL",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Embed",
      link: {
        type: "doc",
        id: "api/v2/reference/embed",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/embed-shorten-token",
          label: "Create a Shortened embed token",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Tagging System",
      link: {
        type: "doc",
        id: "api/v2/reference/tagging-system",
      },
      items: [
        {
          type: "doc",
          id: "api/v2/reference/tagging-system-list",
          label: "List all production tags",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/tagging-system-submit-add-object-tags",
          label: "Add tags to an object",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/tagging-system-submit-remove-object-tags",
          label: "Remove tags from an object",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/tagging-system-recommend-archivable-objects",
          label: "Get all AML objects that are recommended to be archived",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Data Sources",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/data-sources-get",
          label: "Get a Data Source",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-sources-update",
          label: "Update a Data Source",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-sources-delete",
          label: "Delete a Data Source",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-sources-bust-exploration-cache",
          label: "Bust Exploration Cache (Beta)",
          className: "api-method post",
        },
      ],
    },
    {
      type: "category",
      label: "Data Sets",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/data-sets-submit-query",
          label: "Run query on a dataset",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-sets-sql",
          label: "Get a SQL of a query on a dataset",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-sets-get",
          label: "Get a Data Set",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/data-sets-delete",
          label: "Delete a Data Set",
          className: "api-method delete",
        },
      ],
    },
    {
      type: "category",
      label: "Data Models",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/data-models-list",
          label: "List Data Models",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "Query Reports",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/query-reports-get",
          label: "Get a Query Report",
          className: "api-method get",
        },
      ],
    },
    {
      type: "category",
      label: "User Attributes",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/user-attributes-list",
          label: "List User Attributes",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/user-attributes-create",
          label: "Create a User Attribute",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/user-attributes-update",
          label: "Update a User Attribute",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/user-attributes-delete",
          label: "Delete a User Attribute",
          className: "api-method delete",
        },
        {
          type: "doc",
          id: "api/v2/reference/user-attribute-entries-list",
          label: "List User Attribute Entries",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/user-attribute-entries-computed-values",
          label: "Compute User Attribute Values",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/user-attribute-entries-upsert",
          label: "Upsert User Attribute Entries",
          className: "api-method put",
        },
      ],
    },
    {
      type: "category",
      label: "Shareable Links",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/shareable-links-list",
          label: "List Shareable Links",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/shareable-links-create",
          label: "Create a Shareable Link",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/shareable-links-get",
          label: "Get a Shareable Link",
          className: "api-method get",
        },
        {
          type: "doc",
          id: "api/v2/reference/shareable-links-update",
          label: "Update a Shareable Link",
          className: "api-method put",
        },
        {
          type: "doc",
          id: "api/v2/reference/shareable-links-delete",
          label: "Delete a Shareable Link",
          className: "api-method delete",
        },
      ],
    },
    {
      type: "category",
      label: "Webhook",
      items: [
        {
          type: "doc",
          id: "api/v2/reference/git-webhooks-github-event",
          label: "Process GitHub webhook events",
          className: "api-method post",
        },
        {
          type: "doc",
          id: "api/v2/reference/git-webhooks-gitlab-event",
          label: "Process GitLab webhook events",
          className: "api-method post",
        },
      ],
    },
  ],
};

export default sidebar.apisidebar;
