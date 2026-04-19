import { useState } from "react";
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

const Page = styled("div")({
  minHeight: "100vh",
  background:
    "linear-gradient(180deg, #f5f7fb 0%, #f9fafb 18%, #ffffff 52%, #f7f8fa 100%)",
  color: tokens.colors.neutral[900]
});

const Hero = styled("section")({
  position: "relative",
  overflow: "hidden",
  padding: "104px 24px 72px"
});

const HeroGlow = styled("div")({
  position: "absolute",
  inset: "auto -120px -180px auto",
  width: 520,
  height: 520,
  borderRadius: "50%",
  background: `radial-gradient(circle, ${alpha(tokens.colors.brand[300], 0.45)} 0%, rgba(255,255,255,0) 68%)`,
  pointerEvents: "none"
});

const Container = styled("div")({
  width: "min(1180px, calc(100% - 48px))",
  margin: "0 auto"
});

const HeroGrid = styled("div")({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1.05fr) minmax(320px, 0.95fr)",
  gap: 32,
  alignItems: "end",
  "@media (max-width: 960px)": {
    gridTemplateColumns: "1fr"
  }
});

const Eyebrow = styled("div")({
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 12px",
  borderRadius: tokens.radius.pill,
  border: `1px solid ${alpha(tokens.colors.brand[500], 0.18)}`,
  backgroundColor: alpha(tokens.colors.neutral[0], 0.72),
  boxShadow: tokens.shadows.xs
});

const Dot = styled("span")({
  width: 8,
  height: 8,
  borderRadius: "50%",
  backgroundColor: tokens.colors.brand[500]
});

const PosterPanel = styled(Paper)({
  padding: 24,
  borderRadius: tokens.radius.xl,
  border: `1px solid ${alpha(tokens.colors.neutral[300], 0.8)}`,
  background: `linear-gradient(180deg, ${alpha(tokens.colors.neutral[0], 0.92)} 0%, ${alpha(tokens.colors.neutral[0], 0.78)} 100%)`,
  boxShadow: tokens.shadows.lg,
  backdropFilter: "blur(16px)"
});

const Section = styled("section")({
  padding: "0 24px 80px"
});

const SectionHeader = styled("div")({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto",
  gap: 24,
  alignItems: "end",
  marginBottom: 28,
  "@media (max-width: 720px)": {
    gridTemplateColumns: "1fr"
  }
});

const PrinciplesGrid = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 20,
  "@media (max-width: 960px)": {
    gridTemplateColumns: "1fr"
  }
});

const PrincipleCard = styled(Paper)({
  padding: 24,
  borderRadius: tokens.radius.lg,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  boxShadow: tokens.shadows.xs
});

const ShowcaseGrid = styled("div")({
  display: "grid",
  gridTemplateColumns: "340px minmax(0, 1fr)",
  gap: 24,
  alignItems: "start",
  "@media (max-width: 960px)": {
    gridTemplateColumns: "1fr"
  }
});

const PreviewCard = styled(Paper)({
  padding: 24,
  borderRadius: tokens.radius.lg,
  border: `1px solid ${tokens.colors.neutral[200]}`,
  boxShadow: tokens.shadows.sm
});

const TableShell = styled("div")({
  borderRadius: tokens.radius.lg,
  overflow: "hidden"
});

const MetricRow = styled("div")({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 12,
  "@media (max-width: 640px)": {
    gridTemplateColumns: "1fr"
  }
});

const MetricCard = styled("div")({
  padding: 16,
  borderRadius: tokens.radius.md,
  backgroundColor: tokens.colors.neutral[50],
  border: `1px solid ${tokens.colors.neutral[200]}`
});

const componentRows = [
  { id: 1, component: "Button", status: "Ready", note: "五种语义变体，适配中后台主操作" },
  { id: 2, component: "FormField", status: "Ready", note: "统一输入、校验与帮助信息层级" },
  { id: 3, component: "Modal", status: "Ready", note: "标准 confirm 结构与可自定义 footer" },
  { id: 4, component: "Table", status: "Ready", note: "DataGrid 二次封装，偏 ProTable 风格" }
];

export const LandingPage = () => {
  const [open, setOpen] = useState(false);

  return (
    <Page>
      <Hero>
        <HeroGlow />
        <Container>
          <HeroGrid>
            <Stack spacing={4}>
              <Eyebrow>
                <Dot />
                <Typography variant="caption" color="text.secondary">
                  Compass UI · React + TypeScript + MUI Design System
                </Typography>
              </Eyebrow>

              <Stack spacing={2}>
                <Typography variant="h1" sx={{ maxWidth: 760 }}>
                  现代企业后台组件库，建立在 MUI 之上，但不止于默认 MUI。
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640 }}>
                  面向中后台场景的二次封装设计系统，保留可访问性与成熟交互，
                  同时把视觉语言、默认样式、文档与测试统一沉淀下来。
                </Typography>
              </Stack>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button size="lg" onClick={() => setOpen(true)}>
                  查看 Modal 预览
                </Button>
                <Button variant="ghost" size="lg" component="a" href="#/components">
                  浏览组件能力
                </Button>
              </Stack>

              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap>
                <Chip label="Tokens / Theme / Components 三层分离" />
                <Chip label="MUI 可访问性保留" />
                <Chip label="默认态即精致" />
              </Stack>
            </Stack>

            <PosterPanel>
              <Stack spacing={3}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="h3">System Snapshot</Typography>
                  <Chip label="MVP" size="small" />
                </Stack>

                <MetricRow>
                  <MetricCard>
                    <Typography variant="caption" color="text.secondary">
                      Base Components
                    </Typography>
                    <Typography variant="h3">4</Typography>
                  </MetricCard>
                  <MetricCard>
                    <Typography variant="caption" color="text.secondary">
                      Visual Tokens
                    </Typography>
                    <Typography variant="h3">5 Groups</Typography>
                  </MetricCard>
                  <MetricCard>
                    <Typography variant="caption" color="text.secondary">
                      Quality Baseline
                    </Typography>
                    <Typography variant="h3">Stories + Tests</Typography>
                  </MetricCard>
                </MetricRow>

                <Divider />

                <Stack spacing={2}>
                  <Typography variant="body2" color="text.secondary">
                    默认风格偏稳重、克制、带一点 Material You 的清爽感。低饱和品牌蓝，
                    轻阴影、细边框、舒展留白，适合长期维护的企业产品。
                  </Typography>
                  <Stack direction="row" spacing={1.5}>
                    <Button>Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                  </Stack>
                </Stack>
              </Stack>
            </PosterPanel>
          </HeroGrid>
        </Container>
      </Hero>

      <Section>
        <Container>
          <SectionHeader>
            <Stack spacing={1}>
              <Typography variant="h2">Why This System Feels Stable</Typography>
              <Typography variant="body1" color="text.secondary">
                文档要求的四个视角都落到实现里：边界清楚、视觉统一、API 可控、质量可验证。
              </Typography>
            </Stack>
          </SectionHeader>

          <PrinciplesGrid>
            <PrincipleCard>
              <Stack spacing={1.5}>
                <Typography variant="h3">Architect</Typography>
                <Typography variant="body2" color="text.secondary">
                  tokens、theme、component 严格分层，避免样式逻辑和业务扩展混在一起。
                </Typography>
              </Stack>
            </PrincipleCard>
            <PrincipleCard>
              <Stack spacing={1.5}>
                <Typography variant="h3">UI Steward</Typography>
                <Typography variant="body2" color="text.secondary">
                  统一的低饱和色板、细边框、轻阴影和呼吸感 spacing，让默认态也足够精致。
                </Typography>
              </Stack>
            </PrincipleCard>
            <PrincipleCard>
              <Stack spacing={1.5}>
                <Typography variant="h3">Quality Guard</Typography>
                <Typography variant="body2" color="text.secondary">
                  每个基础组件都配套 Storybook 和测试，后续演进时更容易避免回归。
                </Typography>
              </Stack>
            </PrincipleCard>
          </PrinciplesGrid>
        </Container>
      </Section>

      <Section id="button">
        <Container>
          <SectionHeader>
            <Stack spacing={1}>
              <Typography variant="h2">Live Component Preview</Typography>
              <Typography variant="body1" color="text.secondary">
                首页不是静态海报，而是直接展示基础组件在真实后台场景里的组合效果。
              </Typography>
            </Stack>
            <Button variant="text" onClick={() => setOpen(true)}>
              Open modal
            </Button>
          </SectionHeader>

          <ShowcaseGrid>
            <PreviewCard>
              <Stack spacing={3}>
                <Typography variant="h3">Form Surface</Typography>
                <FormField
                  label="Workspace name"
                  helpText="这个名字会展示给平台运营与项目成员。"
                  textFieldProps={{ placeholder: "例如：North Ops Console" }}
                />
                <FormField
                  kind="select"
                  label="Access level"
                  defaultValue="team"
                  options={[
                    { label: "Team only", value: "team" },
                    { label: "Organization", value: "org" }
                  ]}
                />
                <FormField kind="checkbox" label="Enable approval flow" defaultValue />
                <Stack direction="row" spacing={1.5}>
                  <Button fullWidth>Create workspace</Button>
                  <Button variant="ghost" fullWidth>
                    Save draft
                  </Button>
                </Stack>
              </Stack>
            </PreviewCard>

            <PreviewCard>
              <Stack spacing={3}>
                <Typography variant="h3">Table Surface</Typography>
                <TableShell>
                  <Table
                    title="Component Readiness"
                    toolbar={<Button variant="ghost">Filter</Button>}
                    columns={[
                      { field: "component", headerName: "Component", flex: 1, minWidth: 160 },
                      { field: "status", headerName: "Status", flex: 1, minWidth: 120 },
                      { field: "note", headerName: "Note", flex: 1.4, minWidth: 240 }
                    ]}
                    rows={componentRows}
                    paginationModel={{ page: 0, pageSize: 5 }}
                    pageSizeOptions={[5]}
                  />
                </TableShell>
              </Stack>
            </PreviewCard>
          </ShowcaseGrid>
        </Container>
      </Section>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        onCancel={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        title="Compass UI Modal"
        description="基于 Dialog 的统一封装，标准头部、内容区、底部动作区与关闭行为都已经沉淀。"
      >
        <Typography variant="body1" color="text.secondary">
          这类 confirm modal 适合在企业后台里承载删除、归档、发布、审批等关键确认操作。
        </Typography>
      </Modal>
    </Page>
  );
};
