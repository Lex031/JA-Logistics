
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
    AppBar,
    Box,
    Button,
    Container,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemText,
    Stack,
    Toolbar,
    Typography,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const navy = "#0B1830";
const yellow = "#F5C928";

const navigationItems = [
    { label: "Home", href: "/" },
    { label: "Solution", href: "/solution" },
    { label: "About", href: "/about" },
    { label: "Group", href: "/group" },
    { label: "Pitch", href: "/pitch" },
    { label: "Timesaver", href: "/timesaver" },
    { label: "Project", href: "/project" },
];

export default function Navigation({ logo }) {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    const closeMenu = () => setMobileOpen(false);

    const isActive = (href) =>
        href === "/" ? pathname === "/" : pathname.startsWith(href);

    const navLinkSx = (active) => ({
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        py: 1,
        color: active ? "#B58B00" : navy,
        textDecoration: "none",
        fontSize: 14,
        fontWeight: active ? 800 : 600,
        transition: "color 0.2s ease",

        "&::after": {
            content: '""',
            position: "absolute",
            bottom: 0,
            left: 0,
            width: active ? "100%" : "0%",
            height: "2px",
            bgcolor: yellow,
            transition: "width 0.2s ease",
        },

        "&:hover": {
            color: "#B58B00",
        },

        "&:hover::after": {
            width: "100%",
        },
    });

    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: "#fff",
                    color: navy,
                    borderBottom: "1px solid #E9EDF2",
                }}
            >
                <Container maxWidth="lg">
                    <Toolbar
                        disableGutters
                        sx={{
                            minHeight: { xs: 70, md: 86 },
                            display: "flex",
                            justifyContent: "space-between",
                        }}
                    >
                        {/* Logo */}
                        <Stack
                            component={Link}
                            href="/"
                            direction="row"
                            sx={{
                                alignItems: "center",
                                gap: 1.5,
                                textDecoration: "none",
                                color: navy,
                            }}
                        >
                            <Image
                                src={logo}
                                alt="Trackflow logo"
                                width={48}
                                height={48}
                                style={{ objectFit: "contain" }}
                            />

                            <Typography
                                variant="h5"
                                sx={{
                                    fontWeight: 900,
                                    letterSpacing: 1.5,
                                }}
                            >
                                JA LOGISTICS
                            </Typography>
                        </Stack>

                        {/* Desktop navigation */}
                        <Stack
                            direction="row"
                            sx={{
                                display: { xs: "none", md: "flex" },
                                alignItems: "center",
                                gap: 3,
                            }}
                        >
                            {navigationItems.map((item) => (
                                <Box
                                    key={item.href}
                                    component={Link}
                                    href={item.href}
                                    sx={navLinkSx(isActive(item.href))}
                                >
                                    {item.label}
                                </Box>
                            ))}

                            <Button
                                component={Link}
                                href="/contact"
                                variant="contained"
                                sx={{
                                    bgcolor: yellow,
                                    color: navy,
                                    fontWeight: 800,
                                    px: 3,
                                    py: 1.2,
                                    borderRadius: 2,
                                    textTransform: "none",
                                    boxShadow: "none",
                                    "&:hover": {
                                        bgcolor: "#E5B900",
                                        boxShadow: "0 4px 12px rgba(245,201,40,0.25)",
                                    },
                                }}
                            >
                                Get in touch
                            </Button>
                        </Stack>

                        {/* Mobile menu button */}
                        <IconButton
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation menu"
                            sx={{
                                display: { xs: "flex", md: "none" },
                                color: navy,
                            }}
                        >
                            <MenuIcon fontSize="large" />
                        </IconButton>
                    </Toolbar>
                </Container>
            </AppBar>

            {/* Mobile navigation */}
            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={closeMenu}
                slotProps={{
                    paper: {
                        sx: {
                            width: 280,
                            bgcolor: "#fff",
                            p: 2,
                        },
                    },
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 3,
                    }}
                >
                    <Typography
                        variant="h6"
                        sx={{
                            fontWeight: 900,
                            color: navy,
                        }}
                    >
                        TRACKFLOW
                    </Typography>

                    <IconButton
                        onClick={closeMenu}
                        aria-label="Close navigation menu"
                    >
                        <CloseIcon />
                    </IconButton>
                </Stack>

                <List disablePadding>
                    {navigationItems.map((item) => {
                        const active = isActive(item.href);

                        return (
                            <ListItem key={item.href} disablePadding>
                                <ListItemButton
                                    component={Link}
                                    href={item.href}
                                    onClick={closeMenu}
                                    selected={active}
                                    sx={{
                                        borderRadius: 2,
                                        mb: 0.5,
                                        "&.Mui-selected": {
                                            bgcolor: "#FFF7D6",
                                            color: navy,
                                        },
                                        "&.Mui-selected:hover": {
                                            bgcolor: "#FFF1B8",
                                        },
                                    }}
                                >
                                    <ListItemText
                                        primary={item.label}
                                        primaryTypographyProps={{
                                            fontWeight: active ? 800 : 600,
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>

                <Button
                    component={Link}
                    href="/contact"
                    onClick={closeMenu}
                    variant="contained"
                    fullWidth
                    sx={{
                        mt: 2,
                        bgcolor: yellow,
                        color: navy,
                        fontWeight: 800,
                        py: 1.3,
                        borderRadius: 2,
                        textTransform: "none",
                        "&:hover": {
                            bgcolor: "#E5B900",
                        },
                    }}
                >
                    Get in touch
                </Button>
            </Drawer>
        </>
    );
}
