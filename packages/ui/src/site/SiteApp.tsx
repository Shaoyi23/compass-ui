import { useEffect, useMemo, useState } from "react";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { alpha, styled } from "@mui/material/styles";
import { Button } from "../components/Button";
import { FormField } from "../components/FormField";
import { Modal } from "../components/Modal";
import { Table } from "../components/Table";
import { tokens } from "../tokens";
import { LandingPage } from "./LandingPage";

type RouteKey = "home" | "components" | "design";
type ComponentKey = "button" | "form" | "modal" | "table";
type ComponentGroup = "Actions" | "Data Entry" | "Feedback" | "Data Display";
type ComponentView = "preview" | "props" | "usage";

type ComponentDefinition = {
  key: ComponentKey;
  label: string;
  group: ComponentGroup;
  summary: string;
  note: string;
  props: Array<{ name: string; type: string; description: string }>;
  usage: string;
};

const routes: Array<{ key: RouteKey; label: string; hash: string }> = [
  { key: "home", label: "Home", hash: "#/" },
  { key: "components", label: "Components", hash: "#/components" },
  { key: "design", label: "Design", hash: "#/design" }
];

const componentCatalog: ComponentDefinition[] = [
  {
    key: "button",
    label: "Button",
    group: "Actions",
    summary: "五种语义变体，统一主次按钮关系，适合中后台主操作。",
    note: "primary / secondary / ghost / danger / text",
    props: [
      { name: "variant", type: `"primary" | "secondary" | "ghost" | "danger" | "text"`, description: "统一语义层级，不让业务重复定义按钮风格。" },
      { name: "size", type: `"sm" | "md" | "lg"`, description: "通过系统尺寸节奏控制点击热区与视觉密度。" },
      { name: "loading", type: "boolean", description: "进入提交中状态时自动禁用并展示 loading 指示器。" },
      { name: "icon", type: "ReactNode", description: "前后图标能力，适合操作型按钮。" },
      { name: "fullWidth", type: "boolean", description: "在表单底部或窄布局中撑满容器宽度。" }
    ],
    usage: `<Button variant="primary" size="md" loading={false}>
  Create workspace
</Button>`
  },
  {
    key: "form",
    label: "FormField",
    group: "Data Entry",
    summary: "统一 label、help text、error 和 spacing，为表单体验打底。",
    note: "text / select / checkbox / radio",
    props: [
      { name: "kind", type: `"text" | "select" | "checkbox" | "radio"`, description: "统一多种输入类型的壳层和交互反馈。" },
      { name: "label", type: "ReactNode", description: "表单字段标题，保留 required 与 error 联动语义。" },
      { name: "helpText", type: "ReactNode", description: "默认帮助文案，承载输入说明。" },
      { name: "errorText", type: "ReactNode", description: "错误提示会覆盖 helpText，保持反馈优先级。" },
      { name: "options", type: "FormFieldOption[]", description: "在 select 与 radio 模式下驱动选项渲染。" }
    ],
    usage: `<FormField
  kind="select"
  label="Environment"
  defaultValue="prod"
  options={[
    { label: "Production", value: "prod" },
    { label: "Staging", value: "staging" }
  ]}
/>`
  },
  {
    key: "modal",
    label: "Modal",
    group: "Feedback",
    summary: "基于 Dialog 的稳定确认容器，默认结构清晰，不让业务重复搭骨架。",
    note: "confirm footer / custom footer / close action",
    props: [
      { name: "title", type: "ReactNode", description: "弹窗标题区域，适合承载关键确认语义。" },
      { name: "description", type: "ReactNode", description: "补充说明文案，帮助用户理解动作后果。" },
      { name: "footer", type: "ReactNode | null", description: "默认可生成 confirm footer，也支持完全自定义。" },
      { name: "onConfirm", type: "() => void", description: "标准确认动作出口。" },
      { name: "onCancel", type: "() => void", description: "关闭与取消的统一交互出口。" }
    ],
    usage: `<Modal
  open={open}
  title="Publish changes"
  description="The current draft will be promoted to production."
  onConfirm={handleConfirm}
  onCancel={handleClose}
>
  <Typography variant="body1">Review and publish the current draft.</Typography>
</Modal>`
  },
  {
    key: "table",
    label: "Table",
    group: "Data Display",
    summary: "DataGrid 二次封装，默认风格更克制、更高级，也更贴近业务表格。",
    note: "columns / loading / pagination / toolbar",
    props: [
      { name: "columns", type: "GridColDef[]", description: "通过配置驱动列定义，保持业务表格结构清晰。" },
      { name: "rows", type: "GridRowsProp", description: "数据源输入，配合 DataGrid 的稳定能力。" },
      { name: "toolbar", type: "ReactNode", description: "承载筛选、导出、批量操作等业务操作区。" },
      { name: "emptyText", type: "ReactNode", description: "统一空态文案，不再使用默认后台模板风格。" },
      { name: "paginationModel", type: "GridPaginationModel", description: "为分页和远端数据模式保留稳定边界。" }
    ],
    usage: `<Table
  title="Deployment overview"
  columns={columns}
  rows={rows}
  paginationModel={{ page: 0, pageSize: 10 }}
  toolbar={<Button variant="ghost">Filter</Button>}
/>`
  }
];

const getRouteFromHash = (): RouteKey => {
  const hash = window.location.hash;

  switch (hash) {
    case "#/components":
      return "components";
    case "#/design":
      return "design";
    case "#/":
    case "":
    default:
      return "home";
  }
};

const Shell = styled("div")({
  minHeight: "100vh",
  backgroundColor: tokens.colors.neutral[50]
});

const Nav = styled("header")({
  position: "sticky",
  top: 0,
  zIndex: 30,
  backdropFilter: "blur(18px)",
  backgroundColor: alpha(tokens.colors.neutral[0], 0.72),
  borderBottom: `1px solid ${alpha(tokens.colors.neutral[300], 0.8)}`
});

const NavInner = styled("div")({
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
  minHeight: 72,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 24
});

const Brand = styled("a")({
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  color: tokens.colors.neutral[900],
  textDecoration: "none"
});

const BrandMark = styled("span")({
  width: 12,
  height: 12,
  borderRadius: "50%",
  background: `linear-gradient(135deg, ${tokens.colors.brand[400]} 0%, ${tokens.colors.brand[700]} 100%)`,
  boxShadow: tokens.shadows.xs
});

const NavLinks = styled("nav")({
  display: "flex",
  alignItems: "center",
  gap: 10,
  flexWrap: "wrap",
  "@media (max-width: 860px)": {
    display: "none"
  }
});

const AppContainer = styled("div")({
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto",
  padding: "40px 0 80px"
});

const PageHeader = styled("div")({
  marginBottom: 24
});

const DemoCard = styled(Paper)({
  padding: 24,
  borderRadius: tokens.radius.lg,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  boxShadow: tokens.shadows.sm
});

const PanelGrid = styled("div")({
  display: "grid",
  gridTemplateColumns: "280px minmax(0, 1fr)",
  gap: 24,
  alignItems: "start",
  "@media (max-width: 960px)": {
    gridTemplateColumns: "1fr"
  }
});

const AsideCard = styled(Paper)({
  padding: 12,
  borderRadius: tokens.radius.lg,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  boxShadow: tokens.shadows.xs
});

const TokenGrid = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: 24,
  "@media (max-width: 960px)": {
    gridTemplateColumns: "1fr"
  }
});

const SwatchRow = styled("div")({
  display: "grid",
  gridTemplateColumns: "96px minmax(0, 1fr)",
  gap: 12,
  alignItems: "center"
});

const Swatch = styled("div")<{ swatch: string }>(({ swatch }) => ({
  height: 44,
  borderRadius: tokens.radius.sm,
  border: `1px solid ${alpha(tokens.colors.neutral[900], 0.06)}`,
  backgroundColor: swatch
}));

const DescriptionList = styled("div")({
  display: "grid",
  gap: 12
});

const SearchShell = styled("div")({
  marginBottom: 12
});

const SideSection = styled("div")({
  display: "grid",
  gap: 10
});

const GroupLabel = styled(Typography)({
  paddingInline: 8,
  color: tokens.colors.neutral[600]
});

const ViewTabs = styled("div")({
  display: "inline-flex",
  gap: 8,
  padding: 6,
  borderRadius: tokens.radius.pill,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  backgroundColor: tokens.colors.neutral[0]
});

const CodeBlock = styled("pre")({
  margin: 0,
  padding: 18,
  overflowX: "auto",
  borderRadius: tokens.radius.md,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  backgroundColor: tokens.colors.neutral[900],
  color: tokens.colors.neutral[50],
  fontFamily: "\"SFMono-Regular\", Menlo, Monaco, Consolas, monospace",
  fontSize: 13,
  lineHeight: 1.6
});

const PropsTable = styled("div")({
  display: "grid",
  gap: 12
});

const PropRow = styled("div")({
  display: "grid",
  gridTemplateColumns: "160px 220px minmax(0, 1fr)",
  gap: 16,
  padding: "14px 16px",
  borderRadius: tokens.radius.md,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  backgroundColor: tokens.colors.neutral[0],
  "@media (max-width: 960px)": {
    gridTemplateColumns: "1fr"
  }
});

const FlowCard = styled(Paper)({
  padding: 24,
  borderRadius: tokens.radius.lg,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  boxShadow: tokens.shadows.xs
});

const FlowStep = styled("div")({
  padding: "16px 18px",
  borderRadius: tokens.radius.md,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  backgroundColor: tokens.colors.neutral[0]
});

const getComponentPreview = (activeComponent: ComponentKey) => {
  if (activeComponent === "button") {
    return (
      <Stack spacing={3}>
        <Typography variant="h2">Button</Typography>
        <Typography variant="body1" color="text.secondary">
          稳定、简洁的企业后台按钮体系，默认就具备统一的视觉语义和尺寸节奏。
        </Typography>
        <DemoCard>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="text">Text</Button>
          </Stack>
        </DemoCard>
      </Stack>
    );
  }

  if (activeComponent === "form") {
    return (
      <Stack spacing={3}>
        <Typography variant="h2">FormField</Typography>
        <Typography variant="body1" color="text.secondary">
          统一输入、帮助文本、错误态与间距，为后续接入 react-hook-form 预留稳定边界。
        </Typography>
        <DemoCard>
          <Stack spacing={3}>
            <FormField
              label="Project name"
              helpText="这个名称会显示在控制台顶部。"
              textFieldProps={{ placeholder: "Input project name" }}
            />
            <FormField
              kind="select"
              label="Environment"
              defaultValue="prod"
              options={[
                { label: "Production", value: "prod" },
                { label: "Staging", value: "staging" }
              ]}
            />
          </Stack>
        </DemoCard>
      </Stack>
    );
  }

  if (activeComponent === "modal") {
    return <ModalPreviewSection />;
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h2">Table</Typography>
      <Typography variant="body1" color="text.secondary">
        基于 DataGrid 的业务友好封装，样式干净，适合在中后台作为默认表格容器。
      </Typography>
      <DemoCard>
        <Table
          title="Deployment overview"
          toolbar={<Button variant="ghost">Filter</Button>}
          columns={[
            { field: "name", headerName: "Service", flex: 1, minWidth: 160 },
            { field: "owner", headerName: "Owner", flex: 1, minWidth: 120 },
            { field: "status", headerName: "Status", flex: 1, minWidth: 140 }
          ]}
          rows={[
            { id: 1, name: "Gateway", owner: "Luna", status: "Healthy" },
            { id: 2, name: "Analytics", owner: "Miles", status: "Reviewing" }
          ]}
          paginationModel={{ page: 0, pageSize: 5 }}
          pageSizeOptions={[5]}
        />
      </DemoCard>
    </Stack>
  );
};

const ModalPreviewSection = () => {
  const [open, setOpen] = useState(false);

  return (
    <Stack spacing={3}>
      <Typography variant="h2">Modal</Typography>
      <Typography variant="body1" color="text.secondary">
        基于 Dialog 的标准化封装，适合承载确认、归档、删除、审批等关键交互。
      </Typography>
      <DemoCard>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">
          <Button onClick={() => setOpen(true)}>Open confirm modal</Button>
          <Typography variant="body2" color="text.secondary">
            标题、描述、默认 footer 和关闭行为都已经统一好。
          </Typography>
        </Stack>
      </DemoCard>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        title="Publish changes"
        description="The current draft will be promoted to the production workspace."
      >
        <Typography variant="body1" color="text.secondary">
          这个例子展示的是标准 confirm modal，业务只需要关注文案与动作。
        </Typography>
      </Modal>
    </Stack>
  );
};

const ComponentsPage = () => {
  const [activeComponent, setActiveComponent] = useState<ComponentKey>("button");
  const [activeView, setActiveView] = useState<ComponentView>("preview");
  const [query, setQuery] = useState("");

  const handleSearchChange = (event: unknown) => {
    const nextValue = (event as { target: { value: string } }).target.value;
    setQuery(nextValue);
  };

  const filteredCatalog = useMemo(
    () =>
      componentCatalog.filter((item) => {
        const keyword = query.trim().toLowerCase();
        if (!keyword) return true;
        return (
          item.label.toLowerCase().includes(keyword) ||
          item.summary.toLowerCase().includes(keyword) ||
          item.note.toLowerCase().includes(keyword) ||
          item.group.toLowerCase().includes(keyword)
        );
      }),
    [query]
  );

  const groupedCatalog = useMemo(() => {
    const groups: Record<ComponentGroup, ComponentDefinition[]> = {
      Actions: [],
      "Data Entry": [],
      Feedback: [],
      "Data Display": []
    };

    filteredCatalog.forEach((item) => {
      groups[item.group].push(item);
    });

    return groups;
  }, [filteredCatalog]);

  const activeDefinition =
    filteredCatalog.find((item) => item.key === activeComponent) ?? filteredCatalog[0] ?? componentCatalog[0];

  useEffect(() => {
    if (activeDefinition.key !== activeComponent) {
      setActiveComponent(activeDefinition.key);
    }
  }, [activeComponent, activeDefinition]);

  return (
    <Stack spacing={3}>
      <PageHeader>
        <Typography variant="h1">Components</Typography>
        <Typography variant="body1" color="text.secondary">
          组件目录在这里统一承载。随着组件数量增长，顶导航依然只保留高层结构，具体目录交给页内信息架构处理。
        </Typography>
      </PageHeader>

      <PanelGrid>
        <AsideCard>
          <SearchShell>
            <FormField
              label="Search catalog"
              textFieldProps={{ placeholder: "Search component, group, or note" }}
              value={query}
              onChange={handleSearchChange}
            />
          </SearchShell>

          <Stack spacing={2}>
            {(Object.entries(groupedCatalog) as Array<[ComponentGroup, ComponentDefinition[]]>).map(
              ([group, items]) =>
                items.length ? (
                  <SideSection key={group}>
                    <GroupLabel variant="caption">{group}</GroupLabel>
                    <Stack spacing={1}>
                      {items.map((item) => (
                        <Button
                          key={item.key}
                          variant={activeComponent === item.key ? "primary" : "text"}
                          size="sm"
                          fullWidth
                          onClick={() => {
                            setActiveComponent(item.key);
                            setActiveView("preview");
                          }}
                        >
                          {item.label}
                        </Button>
                      ))}
                    </Stack>
                  </SideSection>
                ) : null
            )}
          </Stack>
        </AsideCard>

        <Stack spacing={3}>
          <DemoCard>
            <Stack spacing={2}>
              <Typography variant="h3">Catalog Overview</Typography>
              <Typography variant="body2" color="text.secondary">
                当前目录围绕中后台优先级拆成四类，后续新增组件时可以继续按交互角色扩展，而不是堆平铺导航。
              </Typography>
              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                {componentCatalog.map((item) => (
                  <Chip key={item.key} label={`${item.label} · ${item.group}`} />
                ))}
              </Stack>
            </Stack>
          </DemoCard>

          <Stack spacing={2}>
            <Stack spacing={1}>
              <Typography variant="h2">{activeDefinition.label}</Typography>
              <Typography variant="body1" color="text.secondary">
                {activeDefinition.summary}
              </Typography>
            </Stack>

            <ViewTabs>
              {(["preview", "props", "usage"] as ComponentView[]).map((view) => (
                <Button
                  key={view}
                  variant={activeView === view ? "primary" : "text"}
                  size="sm"
                  onClick={() => setActiveView(view)}
                >
                  {view === "preview" ? "Preview" : view === "props" ? "Props" : "Usage"}
                </Button>
              ))}
            </ViewTabs>
          </Stack>

          {activeView === "preview" ? getComponentPreview(activeDefinition.key) : null}

          {activeView === "props" ? (
            <Stack spacing={3}>
              <DemoCard>
                <Stack spacing={2}>
                  <Typography variant="h3">Stable API</Typography>
                  <PropsTable>
                    {activeDefinition.props.map((prop) => (
                      <PropRow key={prop.name}>
                        <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                          {prop.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {prop.type}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {prop.description}
                        </Typography>
                      </PropRow>
                    ))}
                  </PropsTable>
                </Stack>
              </DemoCard>
            </Stack>
          ) : null}

          {activeView === "usage" ? (
            <Stack spacing={3}>
              <DemoCard>
                <Stack spacing={2}>
                  <Typography variant="h3">Recommended Usage</Typography>
                  <Typography variant="body2" color="text.secondary">
                    优先使用稳定的组件语义，而不是在业务层重新拼一套视觉和交互规则。
                  </Typography>
                  <CodeBlock>{activeDefinition.usage}</CodeBlock>
                </Stack>
              </DemoCard>
            </Stack>
          ) : null}
        </Stack>
      </PanelGrid>
    </Stack>
  );
};

const DesignPage = () => {
  const colorRows = [
    { label: "brand.400", value: tokens.colors.brand[400], note: "辅助高亮、较轻强调色" },
    { label: "brand.600", value: tokens.colors.brand[600], note: "主品牌色，驱动主按钮与关键状态" },
    { label: "neutral.50", value: tokens.colors.neutral[50], note: "大面积浅底，保证页面呼吸感" },
    { label: "neutral.900", value: tokens.colors.neutral[900], note: "主文字与深色操作色" },
    { label: "danger.600", value: tokens.colors.danger[600], note: "风险操作与错误态主色" }
  ];

  const spacingRows = [1, 2, 4, 6, 8, 12].map((key) => ({
    label: `spacing.${key}`,
    value: `${tokens.spacing[key as keyof typeof tokens.spacing]}px`,
    note: key <= 4 ? "字段内节奏" : "分区与布局间距"
  }));

  const radiusRows = [
    { label: "radius.sm", value: `${tokens.radius.sm}px`, note: "输入框与按钮圆角" },
    { label: "radius.md", value: `${tokens.radius.md}px`, note: "默认容器圆角" },
    { label: "radius.lg", value: `${tokens.radius.lg}px`, note: "浮层与弹窗圆角" }
  ];

  const typographyRows = [
    { label: "fontSize.md", value: `${tokens.typography.fontSize.md}px`, note: "正文默认字号" },
    { label: "fontSize.xl", value: `${tokens.typography.fontSize.xl}px`, note: "次级标题" },
    { label: "fontWeight.semibold", value: `${tokens.typography.fontWeight.semibold}`, note: "组件标题与按钮文案" }
  ];

  return (
    <Stack spacing={3}>
      <PageHeader>
        <Typography variant="h1">Design</Typography>
        <Typography variant="body1" color="text.secondary">
          这里展示设计理念、tokens 和 theme 映射，帮助团队理解系统为什么既稳定又可长期扩展。
        </Typography>
      </PageHeader>

      <FlowCard>
        <Stack spacing={3}>
          <Typography variant="h3">Layering Flow</Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <FlowStep>
              <Typography variant="body1" fontWeight={tokens.typography.fontWeight.semibold}>
                1. Tokens
              </Typography>
              <Typography variant="body2" color="text.secondary">
                只存纯设计变量，包含 colors、spacing、radius、shadow、typography。
              </Typography>
            </FlowStep>
            <FlowStep>
              <Typography variant="body1" fontWeight={tokens.typography.fontWeight.semibold}>
                2. Theme
              </Typography>
              <Typography variant="body2" color="text.secondary">
                映射到 palette、typography、shape 和 component overrides，统一共享风格。
              </Typography>
            </FlowStep>
            <FlowStep>
              <Typography variant="body1" fontWeight={tokens.typography.fontWeight.semibold}>
                3. Components
              </Typography>
              <Typography variant="body2" color="text.secondary">
                对业务暴露稳定 API，默认态即精致，不依赖业务层写魔法值修饰。
              </Typography>
            </FlowStep>
          </Stack>
        </Stack>
      </FlowCard>

      <TokenGrid>
        <DemoCard>
          <Stack spacing={3}>
            <Typography variant="h3">Color Tokens</Typography>
            {colorRows.map((row) => (
              <SwatchRow key={row.label}>
                <Swatch swatch={row.value} />
                <Stack spacing={0.5}>
                  <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                    {row.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {row.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.note}
                  </Typography>
                </Stack>
              </SwatchRow>
            ))}
          </Stack>
        </DemoCard>

        <DemoCard>
          <Stack spacing={3}>
            <Typography variant="h3">Spacing Tokens</Typography>
            <PropsTable>
              {spacingRows.map((row) => (
                <PropRow key={row.label}>
                  <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                    {row.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.note}
                  </Typography>
                </PropRow>
              ))}
            </PropsTable>
          </Stack>
        </DemoCard>

        <DemoCard>
          <Stack spacing={3}>
            <Typography variant="h3">Radius & Shadow</Typography>
            <PropsTable>
              {radiusRows.map((row) => (
                <PropRow key={row.label}>
                  <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                    {row.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.note}
                  </Typography>
                </PropRow>
              ))}
              <PropRow>
                <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                  shadow.sm
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {tokens.shadows.sm}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  轻量浮层阴影，避免厚重后台模板感。
                </Typography>
              </PropRow>
              <PropRow>
                <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                  shadow.lg
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {tokens.shadows.lg}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  弹窗与高层级容器阴影，仍保持克制。
                </Typography>
              </PropRow>
            </PropsTable>
          </Stack>
        </DemoCard>

        <DemoCard>
          <Stack spacing={3}>
            <Typography variant="h3">Typography Tokens</Typography>
            <PropsTable>
              {typographyRows.map((row) => (
                <PropRow key={row.label}>
                  <Typography variant="body2" fontWeight={tokens.typography.fontWeight.semibold}>
                    {row.label}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {row.note}
                  </Typography>
                </PropRow>
              ))}
            </PropsTable>
          </Stack>
        </DemoCard>
      </TokenGrid>

      <DemoCard>
        <Stack spacing={3}>
          <Typography variant="h3">Theme Mapping Snapshot</Typography>
          <DescriptionList>
            <Typography variant="body2" color="text.secondary">
              `palette.primary.main` 使用 `brand.600`，把主色语义直接绑定到设计 token。
            </Typography>
            <Typography variant="body2" color="text.secondary">
              `MuiOutlinedInput` 通过 theme overrides 固定边框色、聚焦态和背景色，表单默认态自然统一。
            </Typography>
            <Typography variant="body2" color="text.secondary">
              `MuiDialog` 与 `MuiPaper` 复用 radius 与 shadow tokens，保证浮层和容器语言一致。
            </Typography>
            <Typography variant="body2" color="text.secondary">
              `MuiTableCell` 统一表头字重、分隔线和背景底色，让表格无需业务二次修饰。
            </Typography>
          </DescriptionList>
          <Divider />
          <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
            <Chip label={`primary.main → ${tokens.colors.brand[600]}`} />
            <Chip label={`shape.borderRadius → ${tokens.radius.md}px`} />
            <Chip label={`dialog.shadow → shadow.lg`} />
            <Chip label={`outlinedInput.radius → radius.sm`} />
          </Stack>
        </Stack>
      </DemoCard>
    </Stack>
  );
};

export const SiteApp = () => {
  const [route, setRoute] = useState<RouteKey>(() =>
    typeof window === "undefined" ? "home" : getRouteFromHash()
  );

  useEffect(() => {
    const syncRoute = () => setRoute(getRouteFromHash());
    window.addEventListener("hashchange", syncRoute);
    syncRoute();

    return () => window.removeEventListener("hashchange", syncRoute);
  }, []);

  return (
    <Shell>
      <Nav>
        <NavInner>
          <Brand href="#/">
            <BrandMark />
            <Stack spacing={0}>
              <Typography variant="body1" fontWeight={tokens.typography.fontWeight.semibold}>
                Compass UI
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Enterprise design system
              </Typography>
            </Stack>
          </Brand>

          <NavLinks>
            {routes.map((item) => (
              <Button
                key={item.key}
                variant={route === item.key ? "primary" : "text"}
                size="sm"
                component="a"
                href={item.hash}
              >
                {item.label}
              </Button>
            ))}
          </NavLinks>
        </NavInner>
      </Nav>

      {route === "home" ? <LandingPage /> : null}
      {route === "components" ? (
        <AppContainer>
          <ComponentsPage />
        </AppContainer>
      ) : null}
      {route === "design" ? (
        <AppContainer>
          <DesignPage />
        </AppContainer>
      ) : null}
    </Shell>
  );
};
