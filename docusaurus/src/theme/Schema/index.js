"use strict";
/* ============================================================================
 * Copyright (c) Palo Alto Networks
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * SWIZZLED: Added guards for circular discriminator references
 * ========================================================================== */
var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (
          !desc ||
          ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)
        ) {
          desc = {
            enumerable: true,
            get: function () {
              return m[k];
            },
          };
        }
        Object.defineProperty(o, k2, desc);
      }
    : function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      }
    : function (o, v) {
        o["default"] = v;
      });
var __importStar =
  (this && this.__importStar) ||
  (function () {
    var ownKeys = function (o) {
      ownKeys =
        Object.getOwnPropertyNames ||
        function (o) {
          var ar = [];
          for (var k in o)
            if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
          return ar;
        };
      return ownKeys(o);
    };
    return function (mod) {
      if (mod && mod.__esModule) return mod;
      var result = {};
      if (mod != null)
        for (var k = ownKeys(mod), i = 0; i < k.length; i++)
          if (k[i] !== "default") __createBinding(result, mod, k[i]);
      __setModuleDefault(result, mod);
      return result;
    };
  })();
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const react_1 = __importStar(require("react"));
const Translate_1 = require("@docusaurus/Translate");
const slice_1 = require("@theme/ApiExplorer/SchemaSelection/slice");
const hooks_1 = require("@theme/ApiItem/hooks");
const ArrayBrackets_1 = require("@theme/ArrayBrackets");
const Details_1 = __importDefault(require("@theme/Details"));
const DiscriminatorTabs_1 = __importDefault(
  require("@theme/DiscriminatorTabs")
);
const Markdown_1 = __importDefault(require("@theme/Markdown"));
const SchemaItem_1 = __importDefault(require("@theme/SchemaItem"));
const SchemaTabs_1 = __importDefault(require("@theme/SchemaTabs"));
const TabItem_1 = __importDefault(require("@theme/TabItem"));
const translationIds_1 = require("@theme/translationIds");
// eslint-disable-next-line import/no-extraneous-dependencies
const allof_merge_1 = require("allof-merge");
const clsx_1 = __importDefault(require("clsx"));
const isEmpty_1 = __importDefault(require("lodash/isEmpty"));
const schema_1 = require("docusaurus-theme-openapi-docs/lib/markdown/schema");

// Helper to detect circular reference strings
const isCircularRef = (value) => {
  return typeof value === 'string' && value.startsWith('circular(');
};

// Helper to check if discriminator is valid (object with propertyName)
const isValidDiscriminator = (discriminator) => {
  return discriminator &&
    typeof discriminator === 'object' &&
    typeof discriminator.propertyName === 'string';
};

const mergeAllOf = (allOf) => {
  const onMergeError = (msg) => {
    console.warn(msg);
  };
  const mergedSchemas = (0, allof_merge_1.merge)(allOf, { onMergeError });
  return mergedSchemas ?? {};
};

const findProperty = (schema, propertyName) => {
  if (schema.properties?.[propertyName]) {
    return schema.properties[propertyName];
  }
  if (schema.oneOf) {
    for (const subschema of schema.oneOf) {
      if (typeof subschema === 'string') continue;
      const found = findProperty(subschema, propertyName);
      if (found) return found;
    }
  }
  if (schema.anyOf) {
    for (const subschema of schema.anyOf) {
      if (typeof subschema === 'string') continue;
      const found = findProperty(subschema, propertyName);
      if (found) return found;
    }
  }
  if (schema.allOf) {
    for (const subschema of schema.allOf) {
      if (typeof subschema === 'string') continue;
      const found = findProperty(subschema, propertyName);
      if (found) return found;
    }
  }
  return undefined;
};

const findDiscriminator = (schema) => {
  if (!schema) return undefined;
  if (isValidDiscriminator(schema.discriminator)) {
    return schema.discriminator;
  }
  if (schema.oneOf) {
    for (const subschema of schema.oneOf) {
      if (typeof subschema === 'string') continue;
      const found = findDiscriminator(subschema);
      if (found) return found;
    }
  }
  if (schema.anyOf) {
    for (const subschema of schema.anyOf) {
      if (typeof subschema === 'string') continue;
      const found = findDiscriminator(subschema);
      if (found) return found;
    }
  }
  if (schema.allOf) {
    for (const subschema of schema.allOf) {
      if (typeof subschema === 'string') continue;
      const found = findDiscriminator(subschema);
      if (found) return found;
    }
  }
  return undefined;
};

const MarkdownWrapper = ({ text }) => {
  return react_1.default.createElement(
    "div",
    { style: { marginTop: ".5rem", marginBottom: ".5rem" } },
    react_1.default.createElement(Markdown_1.default, null, text)
  );
};

const Summary = ({ name, schemaName, schema, required }) => {
  const { deprecated, nullable } = schema;
  const isRequired = Array.isArray(required)
    ? required.includes(name)
    : required === true;
  return react_1.default.createElement(
    "summary",
    null,
    react_1.default.createElement(
      "span",
      { className: "openapi-schema__container" },
      react_1.default.createElement(
        "strong",
        {
          className: (0, clsx_1.default)("openapi-schema__property", {
            "openapi-schema__strikethrough": deprecated,
          }),
        },
        name
      ),
      react_1.default.createElement(
        "span",
        { className: "openapi-schema__name" },
        " ",
        schemaName
      ),
      (isRequired || deprecated || nullable) &&
        react_1.default.createElement("span", {
          className: "openapi-schema__divider",
        }),
      nullable &&
        react_1.default.createElement(
          "span",
          { className: "openapi-schema__nullable" },
          (0, Translate_1.translate)({
            id: translationIds_1.OPENAPI_SCHEMA_ITEM.NULLABLE,
            message: "nullable",
          })
        ),
      isRequired &&
        react_1.default.createElement(
          "span",
          { className: "openapi-schema__required" },
          (0, Translate_1.translate)({
            id: translationIds_1.OPENAPI_SCHEMA_ITEM.REQUIRED,
            message: "required",
          })
        ),
      deprecated &&
        react_1.default.createElement(
          "span",
          { className: "openapi-schema__deprecated" },
          (0, Translate_1.translate)({
            id: translationIds_1.OPENAPI_SCHEMA_ITEM.DEPRECATED,
            message: "deprecated",
          })
        )
    )
  );
};

const AnyOneOf = ({ schema, schemaType, schemaPath }) => {
  const key = schema.oneOf ? "oneOf" : "anyOf";
  const schemaArray = schema[key];
  if (!schemaArray || !Array.isArray(schemaArray) || schemaArray.length === 0) {
    return null;
  }
  const type = schema.oneOf
    ? (0, Translate_1.translate)({
        id: translationIds_1.OPENAPI_SCHEMA_ITEM.ONE_OF,
        message: "oneOf",
      })
    : (0, Translate_1.translate)({
        id: translationIds_1.OPENAPI_SCHEMA_ITEM.ANY_OF,
        message: "anyOf",
      });
  const uniqueId = react_1.default.useMemo(
    () => Math.random().toString(36).substring(7),
    []
  );
  let dispatch;
  try {
    dispatch = (0, hooks_1.useTypedDispatch)();
  } catch {
    dispatch = undefined;
  }
  const handleTabChange = (0, react_1.useCallback)(
    (index) => {
      if (schemaPath && dispatch) {
        dispatch((0, slice_1.setSchemaSelection)({ path: schemaPath, index }));
      }
    },
    [schemaPath, dispatch]
  );

  // Filter out circular references and non-object schemas
  const validSchemas = schema[key]?.filter(s => s && typeof s === 'object' && !isCircularRef(s));
  if (!validSchemas || validSchemas.length === 0) {
    return null;
  }

  return react_1.default.createElement(
    react_1.default.Fragment,
    null,
    react_1.default.createElement(
      "span",
      { className: "badge badge--info", style: { marginBottom: "1rem" } },
      type
    ),
    react_1.default.createElement(
      SchemaTabs_1.default,
      { groupId: `schema-${uniqueId}`, lazy: true, onChange: handleTabChange },
      validSchemas.map((anyOneSchema, index) => {
        const computedSchemaName = (0, schema_1.getSchemaName)(anyOneSchema);
        let label =
          anyOneSchema.title || computedSchemaName || anyOneSchema.type;
        if (!label) {
          if (anyOneSchema.oneOf) {
            label = (0, Translate_1.translate)({
              id: translationIds_1.OPENAPI_SCHEMA_ITEM.ONE_OF,
              message: "oneOf",
            });
          } else if (anyOneSchema.anyOf) {
            label = (0, Translate_1.translate)({
              id: translationIds_1.OPENAPI_SCHEMA_ITEM.ANY_OF,
              message: "anyOf",
            });
          } else {
            label = `Option ${index + 1}`;
          }
        }
        const childSchemaPath = schemaPath
          ? `${schemaPath}.${index}`
          : undefined;
        return (
          react_1.default.createElement(
            TabItem_1.default,
            { key: index, label: label, value: `${uniqueId}-${index}-item` },
            (isPrimitive(anyOneSchema) || anyOneSchema.const) &&
              react_1.default.createElement(SchemaItem_1.default, {
                collapsible: false,
                name: undefined,
                schemaName: computedSchemaName,
                schema: anyOneSchema,
                discriminator: false,
                children: null,
              }),
            anyOneSchema.type === "object" &&
              !anyOneSchema.properties &&
              !anyOneSchema.allOf &&
              !anyOneSchema.oneOf &&
              !anyOneSchema.anyOf &&
              react_1.default.createElement(SchemaItem_1.default, {
                collapsible: false,
                name: undefined,
                schemaName: computedSchemaName,
                schema: anyOneSchema,
                discriminator: false,
                children: null,
              }),
            (anyOneSchema.type === "object" || !anyOneSchema.type) &&
              anyOneSchema.properties &&
              react_1.default.createElement(Properties, {
                schema: anyOneSchema,
                schemaType: schemaType,
                schemaPath: childSchemaPath,
              }),
            anyOneSchema.allOf &&
              react_1.default.createElement(SchemaNode, {
                schema: anyOneSchema,
                schemaType: schemaType,
                schemaPath: childSchemaPath,
              }),
            anyOneSchema.oneOf &&
              react_1.default.createElement(SchemaNode, {
                schema: anyOneSchema,
                schemaType: schemaType,
                schemaPath: childSchemaPath,
              }),
            anyOneSchema.anyOf &&
              react_1.default.createElement(SchemaNode, {
                schema: anyOneSchema,
                schemaType: schemaType,
                schemaPath: childSchemaPath,
              }),
            anyOneSchema.items &&
              react_1.default.createElement(Items, {
                schema: anyOneSchema,
                schemaType: schemaType,
                schemaPath: childSchemaPath,
              })
          )
        );
      })
    )
  );
};

const Properties = ({ schema, schemaType, schemaPath }) => {
  const discriminator = schema.discriminator;

  // Skip if discriminator is a circular reference string
  if (typeof discriminator === 'string') {
    // Fall through to render properties without discriminator
  } else if (isValidDiscriminator(discriminator) && !discriminator.mapping) {
    const anyOneOf = schema.oneOf ?? schema.anyOf ?? {};
    const inferredMapping = {};
    Object.entries(anyOneOf).forEach(([_, anyOneSchema]) => {
      if (typeof anyOneSchema !== 'object' || !anyOneSchema) return;
      if (
        schema.properties[discriminator.propertyName] &&
        anyOneSchema.properties?.[discriminator.propertyName]
      )
        delete anyOneSchema.properties[discriminator.propertyName];
      inferredMapping[anyOneSchema.title] = anyOneSchema;
    });
    discriminator["mapping"] = inferredMapping;
  }

  if (!schema.properties || Object.keys(schema.properties).length === 0) {
    if (discriminator && typeof discriminator === 'object') {
      return null;
    }
    return react_1.default.createElement(SchemaItem_1.default, {
      collapsible: false,
      name: "",
      required: false,
      schemaName: "object",
      schema: {},
    });
  }
  return react_1.default.createElement(
    react_1.default.Fragment,
    null,
    Object.entries(schema.properties).map(([key, val]) =>
      react_1.default.createElement(SchemaEdge, {
        key: key,
        name: key,
        schema: val,
        required: Array.isArray(schema.required)
          ? schema.required.includes(key)
          : false,
        discriminator: isValidDiscriminator(discriminator) ? discriminator : false,
        schemaType: schemaType,
        schemaPath: schemaPath ? `${schemaPath}.${key}` : undefined,
      })
    )
  );
};

const PropertyDiscriminator = ({
  name,
  schemaName,
  schema,
  schemaType,
  discriminator,
  required,
}) => {
  if (!schema) {
    return null;
  }

  // Filter out circular references from mapping
  const validMappingEntries = discriminator.mapping
    ? Object.entries(discriminator.mapping).filter(
        ([_, value]) => value && typeof value === 'object' && !isCircularRef(value)
      )
    : [];

  return react_1.default.createElement(
    react_1.default.Fragment,
    null,
    react_1.default.createElement(
      "div",
      { className: "openapi-discriminator__item openapi-schema__list-item" },
      react_1.default.createElement(
        "div",
        null,
        react_1.default.createElement(
          "span",
          { className: "openapi-schema__container" },
          react_1.default.createElement(
            "strong",
            {
              className: "openapi-discriminator__name openapi-schema__property",
            },
            name
          ),
          schemaName &&
            react_1.default.createElement(
              "span",
              { className: "openapi-schema__name" },
              " ",
              schemaName
            ),
          required &&
            react_1.default.createElement("span", {
              className: "openapi-schema__divider",
            }),
          required &&
            react_1.default.createElement(
              "span",
              { className: "openapi-schema__required" },
              (0, Translate_1.translate)({
                id: translationIds_1.OPENAPI_SCHEMA_ITEM.REQUIRED,
                message: "required",
              })
            )
        ),
        react_1.default.createElement(
          "div",
          { style: { marginLeft: "1rem" } },
          schema.description &&
            react_1.default.createElement(MarkdownWrapper, {
              text: schema.description,
            }),
          (0, schema_1.getQualifierMessage)(discriminator) &&
            react_1.default.createElement(MarkdownWrapper, {
              text: (0, schema_1.getQualifierMessage)(discriminator),
            })
        ),
        validMappingEntries.length > 0 &&
          react_1.default.createElement(
            DiscriminatorTabs_1.default,
            { className: "openapi-tabs__discriminator" },
            validMappingEntries.map(([key, value], index) =>
              react_1.default.createElement(
                TabItem_1.default,
                { key: index, label: key, value: `${index}-item-discriminator` },
                react_1.default.createElement(SchemaNode, {
                  schema: value,
                  schemaType: schemaType,
                })
              )
            )
          )
      )
    ),
    schema.properties &&
      Object.entries(schema.properties).map(
        ([key, val]) =>
          key !== discriminator.propertyName &&
          react_1.default.createElement(SchemaEdge, {
            key: key,
            name: key,
            schema: val,
            required: Array.isArray(schema.required)
              ? schema.required.includes(key)
              : false,
            discriminator: false,
            schemaType: schemaType,
          })
      )
  );
};

const DiscriminatorNode = ({ discriminator, schema, schemaType }) => {
  // Guard against invalid discriminator (string or missing propertyName)
  if (!isValidDiscriminator(discriminator)) {
    // Fall back to rendering schema without discriminator
    return renderChildren(schema, schemaType, undefined);
  }

  let discriminatedSchemas = {};
  let inferredMapping = {};
  const discriminatorProperty =
    findProperty(schema, discriminator.propertyName) ?? {};
  if (schema.allOf) {
    const mergedSchemas = mergeAllOf(schema);
    if (mergedSchemas.oneOf || mergedSchemas.anyOf) {
      discriminatedSchemas = mergedSchemas.oneOf || mergedSchemas.anyOf;
    }
  } else if (schema.oneOf || schema.anyOf) {
    discriminatedSchemas = schema.oneOf || schema.anyOf;
  }

  if (!discriminator.mapping) {
    Object.entries(discriminatedSchemas).forEach(([_, subschema], index) => {
      if (typeof subschema === 'object' && subschema) {
        inferredMapping[subschema.title ?? `PROP${index}`] = subschema;
      }
    });
    discriminator.mapping = inferredMapping;
  }

  // Filter and process only valid (non-circular) mappings
  const validMappingKeys = Object.keys(discriminator.mapping).filter(key => {
    const subSchema = discriminator.mapping[key];
    return subSchema && typeof subSchema === 'object' && !isCircularRef(subSchema);
  });

  validMappingKeys.forEach((key) => {
    const subSchema = discriminator.mapping[key];
    let mergedSubSchema = {};
    if (subSchema.allOf) {
      mergedSubSchema = mergeAllOf(subSchema);
    }
    const subProperties = subSchema.properties || mergedSubSchema.properties;
    if (subProperties && subProperties[discriminator.propertyName]) {
      if (schema.properties) {
        schema.properties[discriminator.propertyName] = {
          ...schema.properties[discriminator.propertyName],
          ...subProperties[discriminator.propertyName],
        };
        if (subSchema.required && !schema.required) {
          schema.required = subSchema.required;
        }
        delete subProperties[discriminator.propertyName];
      } else {
        schema.properties = {};
        schema.properties[discriminator.propertyName] =
          subProperties[discriminator.propertyName];
        delete subProperties[discriminator.propertyName];
      }
    }
  });

  const name = discriminator.propertyName;
  const schemaName = (0, schema_1.getSchemaName)(discriminatorProperty);

  return react_1.default.createElement(PropertyDiscriminator, {
    name: name,
    schemaName: schemaName,
    schema: schema,
    schemaType: schemaType,
    discriminator: discriminator,
    required: Array.isArray(schema.required)
      ? schema.required.includes(name)
      : schema.required,
  });
};

const AdditionalProperties = ({ schema, schemaType }) => {
  const additionalProperties = schema.additionalProperties;
  if (!additionalProperties) return null;
  if (
    additionalProperties === true ||
    (0, isEmpty_1.default)(additionalProperties)
  ) {
    return react_1.default.createElement(SchemaItem_1.default, {
      name: "property name*",
      required: false,
      schemaName: "any",
      schema: schema,
      collapsible: false,
      discriminator: false,
    });
  }
  if (
    additionalProperties.properties ||
    additionalProperties.items ||
    additionalProperties.allOf ||
    additionalProperties.additionalProperties ||
    additionalProperties.oneOf ||
    additionalProperties.anyOf
  ) {
    const title =
      additionalProperties.title ||
      (0, schema_1.getSchemaName)(additionalProperties);
    const required = schema.required || false;
    return react_1.default.createElement(SchemaNodeDetails, {
      name: "property name*",
      schemaName: title,
      required: required,
      nullable: schema.nullable,
      schema: additionalProperties,
      schemaType: schemaType,
    });
  }
  if (
    additionalProperties.type === "string" ||
    additionalProperties.type === "boolean" ||
    additionalProperties.type === "integer" ||
    additionalProperties.type === "number" ||
    additionalProperties.type === "object"
  ) {
    const schemaName = (0, schema_1.getSchemaName)(additionalProperties);
    return react_1.default.createElement(SchemaItem_1.default, {
      name: "property name*",
      required: false,
      schemaName: schemaName,
      schema: additionalProperties,
      collapsible: false,
      discriminator: false,
      children: null,
    });
  }
  return null;
};

const SchemaNodeDetails = ({
  name,
  schemaName,
  schema,
  required,
  schemaType,
  schemaPath,
}) => {
  return react_1.default.createElement(
    SchemaItem_1.default,
    { collapsible: true },
    react_1.default.createElement(
      Details_1.default,
      {
        className: "openapi-markdown__details",
        summary: react_1.default.createElement(Summary, {
          name: name,
          schemaName: schemaName,
          schema: schema,
          required: required,
        }),
      },
      react_1.default.createElement(
        "div",
        { style: { marginLeft: "1rem" } },
        schema.description &&
          react_1.default.createElement(MarkdownWrapper, {
            text: schema.description,
          }),
        (0, schema_1.getQualifierMessage)(schema) &&
          react_1.default.createElement(MarkdownWrapper, {
            text: (0, schema_1.getQualifierMessage)(schema),
          }),
        react_1.default.createElement(SchemaNode, {
          schema: schema,
          schemaType: schemaType,
          schemaPath: schemaPath,
        })
      )
    )
  );
};

const Items = ({ schema, schemaType, schemaPath }) => {
  let itemsSchema = schema.items;
  if (schema.items?.allOf) {
    itemsSchema = mergeAllOf(schema.items);
  }
  const hasOneOfAnyOf = itemsSchema?.oneOf || itemsSchema?.anyOf;
  const hasProperties = itemsSchema?.properties;
  const hasAdditionalProperties = itemsSchema?.additionalProperties;
  const itemsSchemaPath = schemaPath ? `${schemaPath}.items` : undefined;
  if (hasOneOfAnyOf || hasProperties || hasAdditionalProperties) {
    return react_1.default.createElement(
      react_1.default.Fragment,
      null,
      react_1.default.createElement(ArrayBrackets_1.OpeningArrayBracket, null),
      hasOneOfAnyOf &&
        react_1.default.createElement(AnyOneOf, {
          schema: itemsSchema,
          schemaType: schemaType,
          schemaPath: itemsSchemaPath,
        }),
      hasProperties &&
        react_1.default.createElement(Properties, {
          schema: itemsSchema,
          schemaType: schemaType,
          schemaPath: itemsSchemaPath,
        }),
      hasAdditionalProperties &&
        react_1.default.createElement(AdditionalProperties, {
          schema: itemsSchema,
          schemaType: schemaType,
        }),
      react_1.default.createElement(ArrayBrackets_1.ClosingArrayBracket, null)
    );
  }
  if (
    itemsSchema?.type === "string" ||
    itemsSchema?.type === "number" ||
    itemsSchema?.type === "integer" ||
    itemsSchema?.type === "boolean" ||
    itemsSchema?.type === "object"
  ) {
    return react_1.default.createElement(
      "div",
      { style: { marginLeft: ".5rem" } },
      react_1.default.createElement(ArrayBrackets_1.OpeningArrayBracket, null),
      react_1.default.createElement(SchemaItem_1.default, {
        collapsible: false,
        name: "",
        schemaName: (0, schema_1.getSchemaName)(itemsSchema),
        schema: itemsSchema,
        discriminator: false,
        children: null,
      }),
      react_1.default.createElement(ArrayBrackets_1.ClosingArrayBracket, null)
    );
  }
  return react_1.default.createElement(
    react_1.default.Fragment,
    null,
    react_1.default.createElement(ArrayBrackets_1.OpeningArrayBracket, null),
    Object.entries(itemsSchema || {}).map(([key, val]) =>
      react_1.default.createElement(SchemaEdge, {
        key: key,
        name: key,
        schema: val,
        schemaType: schemaType,
        required: Array.isArray(schema.required)
          ? schema.required.includes(key)
          : false,
      })
    ),
    react_1.default.createElement(ArrayBrackets_1.ClosingArrayBracket, null)
  );
};

const SchemaEdge = ({
  name,
  schema,
  required,
  discriminator,
  schemaType,
  schemaPath,
}) => {
  if (
    (schemaType === "request" && schema.readOnly) ||
    (schemaType === "response" && schema.writeOnly)
  ) {
    return null;
  }
  const schemaName = (0, schema_1.getSchemaName)(schema);
  if (isValidDiscriminator(discriminator) && discriminator.propertyName === name) {
    return react_1.default.createElement(PropertyDiscriminator, {
      name: name,
      schemaName: schemaName,
      schema: schema,
      schemaType: schemaType,
      discriminator: discriminator,
      required: required,
    });
  }
  if (schema.oneOf || schema.anyOf) {
    return react_1.default.createElement(SchemaNodeDetails, {
      name: name,
      schemaName: schemaName,
      schemaType: schemaType,
      required: required,
      schema: schema,
      nullable: schema.nullable,
      schemaPath: schemaPath,
    });
  }
  if (schema.properties) {
    return react_1.default.createElement(SchemaNodeDetails, {
      name: name,
      schemaName: schemaName,
      schemaType: schemaType,
      required: required,
      schema: schema,
      nullable: schema.nullable,
      schemaPath: schemaPath,
    });
  }
  if (schema.additionalProperties) {
    return react_1.default.createElement(SchemaNodeDetails, {
      name: name,
      schemaName: schemaName,
      schemaType: schemaType,
      required: required,
      schema: schema,
      nullable: schema.nullable,
      schemaPath: schemaPath,
    });
  }
  if (schema.items?.properties) {
    return react_1.default.createElement(SchemaNodeDetails, {
      name: name,
      schemaName: schemaName,
      required: required,
      nullable: schema.nullable,
      schema: schema,
      schemaType: schemaType,
      schemaPath: schemaPath,
    });
  }
  if (schema.items?.anyOf || schema.items?.oneOf || schema.items?.allOf) {
    return react_1.default.createElement(SchemaNodeDetails, {
      name: name,
      schemaName: schemaName,
      required: required,
      nullable: schema.nullable,
      schema: schema,
      schemaType: schemaType,
      schemaPath: schemaPath,
    });
  }
  if (schema.allOf) {
    if (
      schema.allOf &&
      schema.allOf.length &&
      schema.allOf.length === 1 &&
      typeof schema.allOf[0] === "string"
    ) {
      return react_1.default.createElement(SchemaItem_1.default, {
        collapsible: false,
        name: name,
        required: Array.isArray(required) ? required.includes(name) : required,
        schemaName: schema.allOf[0],
        schema: schema.allOf[0],
        discriminator: false,
        children: null,
      });
    }
    const mergedSchemas = mergeAllOf(schema);
    if (
      (schemaType === "request" && mergedSchemas.readOnly) ||
      (schemaType === "response" && mergedSchemas.writeOnly)
    ) {
      return null;
    }
    const mergedSchemaName = (0, schema_1.getSchemaName)(mergedSchemas);
    if (mergedSchemas.oneOf || mergedSchemas.anyOf) {
      return react_1.default.createElement(SchemaNodeDetails, {
        name: name,
        schemaName: mergedSchemaName,
        required: Array.isArray(required) ? required.includes(name) : required,
        nullable: mergedSchemas.nullable,
        schema: mergedSchemas,
        schemaType: schemaType,
        schemaPath: schemaPath,
      });
    }
    if (mergedSchemas.properties !== undefined) {
      return react_1.default.createElement(SchemaNodeDetails, {
        name: name,
        schemaName: mergedSchemaName,
        required: Array.isArray(required) ? required.includes(name) : required,
        nullable: mergedSchemas.nullable,
        schema: mergedSchemas,
        schemaType: schemaType,
        schemaPath: schemaPath,
      });
    }
    if (mergedSchemas.items?.properties) {
      return react_1.default.createElement(SchemaNodeDetails, {
        name: name,
        schemaName: mergedSchemaName,
        required: Array.isArray(required) ? required.includes(name) : required,
        nullable: mergedSchemas.nullable,
        schema: mergedSchemas,
        schemaType: schemaType,
        schemaPath: schemaPath,
      });
    }
    return react_1.default.createElement(SchemaItem_1.default, {
      collapsible: false,
      name: name,
      required: Array.isArray(required) ? required.includes(name) : required,
      schemaName: mergedSchemaName,
      schema: mergedSchemas,
      discriminator: false,
      children: null,
    });
  }
  return react_1.default.createElement(SchemaItem_1.default, {
    collapsible: false,
    name: name,
    required: Array.isArray(required) ? required.includes(name) : required,
    schemaName: schemaName,
    schema: schema,
    discriminator: false,
    children: null,
  });
};

function renderChildren(schema, schemaType, schemaPath) {
  return react_1.default.createElement(
    react_1.default.Fragment,
    null,
    schema.oneOf &&
      react_1.default.createElement(AnyOneOf, {
        schema: schema,
        schemaType: schemaType,
        schemaPath: schemaPath,
      }),
    schema.anyOf &&
      react_1.default.createElement(AnyOneOf, {
        schema: schema,
        schemaType: schemaType,
        schemaPath: schemaPath,
      }),
    schema.properties &&
      react_1.default.createElement(Properties, {
        schema: schema,
        schemaType: schemaType,
        schemaPath: schemaPath,
      }),
    schema.additionalProperties &&
      react_1.default.createElement(AdditionalProperties, {
        schema: schema,
        schemaType: schemaType,
      }),
    schema.items &&
      react_1.default.createElement(Items, {
        schema: schema,
        schemaType: schemaType,
        schemaPath: schemaPath,
      })
  );
}

const SchemaNode = ({ schema, schemaType, schemaPath }) => {
  if (
    (schemaType === "request" && schema.readOnly) ||
    (schemaType === "response" && schema.writeOnly)
  ) {
    return null;
  }
  let workingSchema = schema;
  const resolvedDiscriminator =
    isValidDiscriminator(schema.discriminator)
      ? schema.discriminator
      : findDiscriminator(schema);
  if (schema.allOf && !isValidDiscriminator(schema.discriminator) && resolvedDiscriminator) {
    workingSchema = mergeAllOf(schema);
  }
  if (!isValidDiscriminator(workingSchema.discriminator) && resolvedDiscriminator) {
    workingSchema.discriminator = resolvedDiscriminator;
  }
  if (isValidDiscriminator(workingSchema.discriminator)) {
    const { discriminator } = workingSchema;
    return react_1.default.createElement(DiscriminatorNode, {
      discriminator: discriminator,
      schema: workingSchema,
      schemaType: schemaType,
    });
  }
  if (schema.allOf) {
    const oneOfItems = schema.allOf.filter((item) =>
      item && typeof item === 'object' && (item.oneOf || item.anyOf)
    );
    const hasMultipleChoices = oneOfItems.length > 1;
    if (hasMultipleChoices) {
      const mergedSchemas = mergeAllOf(schema);
      if (
        (schemaType === "request" && mergedSchemas.readOnly) ||
        (schemaType === "response" && mergedSchemas.writeOnly)
      ) {
        return null;
      }
      return react_1.default.createElement(
        "div",
        null,
        schema.allOf.map((item, index) => {
          if (item && typeof item === 'object' && (item.oneOf || item.anyOf)) {
            const itemSchemaPath = schemaPath
              ? `${schemaPath}.allOf.${index}`
              : undefined;
            return react_1.default.createElement(
              "div",
              { key: index },
              react_1.default.createElement(AnyOneOf, {
                schema: item,
                schemaType: schemaType,
                schemaPath: itemSchemaPath,
              })
            );
          }
          return null;
        }),
        mergedSchemas.properties &&
          react_1.default.createElement(Properties, {
            schema: mergedSchemas,
            schemaType: schemaType,
            schemaPath: schemaPath,
          }),
        mergedSchemas.items &&
          react_1.default.createElement(Items, {
            schema: mergedSchemas,
            schemaType: schemaType,
            schemaPath: schemaPath,
          })
      );
    }
    const mergedSchemas = mergeAllOf(schema);
    if (
      (schemaType === "request" && mergedSchemas.readOnly) ||
      (schemaType === "response" && mergedSchemas.writeOnly)
    ) {
      return null;
    }
    return react_1.default.createElement(
      "div",
      null,
      mergedSchemas.oneOf &&
        react_1.default.createElement(AnyOneOf, {
          schema: mergedSchemas,
          schemaType: schemaType,
          schemaPath: schemaPath,
        }),
      mergedSchemas.anyOf &&
        react_1.default.createElement(AnyOneOf, {
          schema: mergedSchemas,
          schemaType: schemaType,
          schemaPath: schemaPath,
        }),
      mergedSchemas.properties &&
        react_1.default.createElement(Properties, {
          schema: mergedSchemas,
          schemaType: schemaType,
          schemaPath: schemaPath,
        }),
      mergedSchemas.items &&
        react_1.default.createElement(Items, {
          schema: mergedSchemas,
          schemaType: schemaType,
          schemaPath: schemaPath,
        })
    );
  }
  if (
    schema.type &&
    !schema.oneOf &&
    !schema.anyOf &&
    !schema.properties &&
    !schema.allOf &&
    !schema.items &&
    !schema.additionalProperties
  ) {
    const schemaName = (0, schema_1.getSchemaName)(schema);
    return react_1.default.createElement(SchemaItem_1.default, {
      collapsible: false,
      name: schema.type,
      required: Boolean(schema.required),
      schemaName: schemaName,
      schema: schema,
      discriminator: false,
      children: null,
    });
  }
  return renderChildren(schema, schemaType, schemaPath);
};

exports.default = SchemaNode;

const PRIMITIVE_TYPES = {
  string: true,
  number: true,
  integer: true,
  boolean: true,
  null: true,
};

const isPrimitive = (schema) => {
  if (schema.enum && !schema.type) {
    return true;
  }
  return PRIMITIVE_TYPES[schema.type];
};
