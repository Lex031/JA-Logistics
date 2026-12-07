
"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    MenuItem,
    Snackbar,
    TextField,
    Typography,
} from "@mui/material";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

const contactSchema = yup.object({
    name: yup
        .string()
        .trim()
        .required("Please enter your name")
        .min(2, "Name must be at least 2 characters")
        .max(100, "Name cannot exceed 100 characters"),
    email: yup
        .string()
        .transform((value) => value.trim())
        .matches(/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, "Please enter a valid email address")
        .required("Please enter your email address"),
    subject: yup
        .string()
        .required("Please select a subject")
        .oneOf(
            [
                "General inquiry",
                "Questions about LEGO trains",
                "Website feedback",
                "Collaboration",
                "Other",
            ],
            "Please select a valid subject"
        ),
    message: yup
        .string()
        .trim()
        .required("Please enter a message")
        .min(10, "Message must be at least 10 characters")
        .max(5000, "Message cannot exceed 5000 characters"),
});


export default function ContactForm() {
    const [feedback, setFeedback] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(contactSchema),
        defaultValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
    });

    const [loading, setLoading] = useState(false);
    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Noget gik galt.");
            }

            setFeedback({
                open: true,
                message: result.message,
                severity: "success",
            });

            reset();
        } catch (error) {
            setFeedback({
                open: true,
                message: error.message || "Kunne ikke sende beskeden.",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ py: 6 }}>
            <Box
                sx={{
                    maxWidth: 650,
                    mx: "auto",
                    bgcolor: "#fff",
                    color: "#071224",
                    p: { xs: 3, sm: 5 },
                    borderRadius: 3,
                    boxShadow: 4,
                }}
            >
                <Typography variant="h4" fontWeight="bold" gutterBottom>
                    Contact us
                </Typography>

                <Typography color="text.secondary" sx={{ mb: 4 }}>
                    Have questions, ideas or comments about our LEGO trains?
                    We'd love to hear from you!
                </Typography>

                <Box
                    component="form"
                    onSubmit={handleSubmit(onSubmit)}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 2.5,
                    }}
                >
                    <Controller
                        name="name"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Name"
                                fullWidth
                                required
                                error={!!errors.name}
                                helperText={errors.name?.message}
                            />)}
                    />
                    <Controller
                        name="email"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="E-mail"
                                type="email"
                                fullWidth
                                required
                            />)}
                    />
                    <Controller
                        name="subject"
                        control={control}
                        render={({ field, fieldState: { error } }) => (
                            <TextField
                                {...field}
                                select
                                label="Subject"
                                fullWidth
                                error={!!error}
                                helperText={error?.message}
                            >
                                <MenuItem value="General inquiry">
                                    General inquiry
                                </MenuItem>
                                <MenuItem value="Questions about LEGO trains">
                                    Questions about LEGO trains
                                </MenuItem>
                                <MenuItem value="Website feedback">
                                    Website feedback
                                </MenuItem>
                                <MenuItem value="Collaboration">
                                    Collaboration
                                </MenuItem>
                                <MenuItem value="Other">
                                    Other
                                </MenuItem>
                            </TextField>
                        )}
                    />
                    <Controller
                        name="message"
                        control={control}
                        render={({ field }) => (
                            <TextField
                                {...field}
                                label="Message"
                                multiline
                                rows={6}
                                fullWidth
                                required
                            />)}
                    />

                    <Button
                        type="submit"
                        variant="contained"
                        disabled={loading}
                        sx={{
                            bgcolor: "#071224",
                            color: "#fff",
                            py: 1.5,
                            fontWeight: "bold",
                            fontSize: "1rem",
                            borderRadius: 2,
                            boxShadow: "none",
                            "&:hover": {
                                bgcolor: "#13243D",
                                boxShadow: "none",
                            },
                            "&.Mui-disabled": {
                                bgcolor: "#526174",
                                color: "#fff",
                            },
                        }}
                    >
                        {loading ? (
                            <CircularProgress size={24} color="inherit" />
                        ) : (
                            "Send message"
                        )}
                    </Button>
                </Box>
            </Box>

            <Snackbar
                open={feedback.open}
                autoHideDuration={6000}
                onClose={() =>
                    setFeedback((prev) => ({ ...prev, open: false }))
                }
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "center",
                }}
            >
                <Alert
                    severity={feedback.severity}
                    variant="filled"
                    onClose={() =>
                        setFeedback((prev) => ({ ...prev, open: false }))
                    }
                >
                    {feedback.message}
                </Alert>
            </Snackbar>
        </Container>
    );
}
