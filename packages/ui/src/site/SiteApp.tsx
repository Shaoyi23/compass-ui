import { useEffect, useState } from "react";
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

type RouteKey = "home" | "button" | "form" | "modal" | "table";

const routes: Array<{ key: RouteKey; label: string; hash: string }> = [
  { key: "home", label: "Home", hash: "#/" },
  { key: "button", label: "Button", hash: "#/button" },
  { key: "form", label: "Form", hash: "#/form" },
  { key: "modal", label: "Modal", hash: "#/modal" },
  { key: "table", label: "Table", hash: "#/table" }
];

const getRouteFromHash = (): RouteKey => {
  const hash = window.location.hash;

  switch (hash) {
    case "#/button":
      return "button";
    case "#/form":
      return "form";
    case "#/modal":
      return "modal";
    case "#/table":
      return "table";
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

const renderComponentPage = (route: RouteKey) => {
  if (route === "button") {
    return (
      <Stack spacing={3}>
        <PageHeader>
          <Typography variant="h2">Button</Typography>
          <Typography variant="body1" color="text.secondary">
            稳定、简洁的企业后台按钮体系，默认就具备统一的视觉语义和尺寸节奏。
          </Typography>
        </PageHeader>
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

  if (route === "form") {
    return (
      <Stack spacing={3}>
        <PageHeader>
          <Typography variant="h2">FormField</Typography>
          <Typography variant="body1" color="text.secondary">
            统一输入、帮助文本、错误态与间距，为后续接入 react-hook-form 预留稳定边界。
          </Typography>
        </PageHeader>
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

  if (route === "modal") {
    return <ModalShowcasePage />;
  }

  return (
    <Stack spacing={3}>
      <PageHeader>
        <Typography variant="h2">Table</Typography>
        <Typography variant="body1" color="text.secondary">
          基于 DataGrid 的业务友好封装，样式干净，适合在中后台作为默认表格容器。
        </Typography>
      </PageHeader>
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

const ModalShowcasePage = () => {
  const [open, setOpen] = useState(false);

  return (
    <Stack spacing={3}>
      <PageHeader>
        <Typography variant="h2">Modal</Typography>
        <Typography variant="body1" color="text.secondary">
          基于 Dialog 的标准化封装，适合承载确认、归档、删除、审批等关键交互。
        </Typography>
      </PageHeader>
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

          <Button
            variant="ghost"
            size="sm"
            onClick={() => window.open("http://localhost:6006", "_blank", "noopener,noreferrer")}
          >
            Storybook
          </Button>
        </NavInner>
      </Nav>

      {route === "home" ? (
        <LandingPage />
      ) : (
        <AppContainer>{renderComponentPage(route)}</AppContainer>
      )}
    </Shell>
  );
};
