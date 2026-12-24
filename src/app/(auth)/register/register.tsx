"use client";

import { Button, Card, Form, Input, InputGroup, Label, TextField } from "@heroui/react";
import Link from "next/link";
import { Eye, EyeSlash } from "@gravity-ui/icons";
import { useRegister } from "@/hooks/register";
import { submitRegister } from "./logic";

export default function Register() {
    const { isPasswordVisible, handleVisiblePassword } = useRegister();

    return (
        <div className="mx-auto w-full max-w-md">
            <Card className="overflow-hidden">
                <Card.Header className="px-8 pt-8 pb-6">
                    <Card.Title className="text-2xl font-bold text-danger">Create an account</Card.Title>
                    <Card.Description className="mt-1 text-sm text-default-500">
                        Already have an account?{" "}
                        <Link href="/login" className="font-semibold text-danger-400">
                            Login here
                        </Link>
                    </Card.Description>
                </Card.Header>

                <Form onSubmit={submitRegister}>
                    <Card.Content className="px-8">
                        <div className="flex flex-col gap-5">
                            <TextField className="w-full" name="fullName">
                                <Label>Full Name</Label>
                                <Input className="w-full" placeholder="Royan Ganteng" />
                            </TextField>

                            <TextField className="w-full" name="userName">
                                <Label>Username</Label>
                                <Input className="w-full" placeholder="royanganteng" />
                            </TextField>

                            <TextField className="w-full" name="email" type="email">
                                <Label>Email</Label>
                                <Input className="w-full" type="email" placeholder="email@example.com" />
                            </TextField>

                            <TextField className="w-full" name="password">
                                <Label>Password</Label>
                                <InputGroup className="w-full">
                                    <InputGroup.Input
                                        className="w-full"
                                        type={isPasswordVisible.password ? "text" : "password"}
                                        placeholder="Enter your password"
                                    />
                                    <InputGroup.Suffix className="pe-1">
                                        <Button
                                            isIconOnly
                                            aria-label={isPasswordVisible.password ? "Hide password" : "Show password"}
                                            size="sm"
                                            variant="ghost"
                                            onPress={() => handleVisiblePassword("password")}
                                        >
                                            {isPasswordVisible.password ? (
                                                <Eye className="size-4" />
                                            ) : (
                                                <EyeSlash className="size-4" />
                                            )}
                                        </Button>
                                    </InputGroup.Suffix>
                                </InputGroup>
                            </TextField>

                            <TextField className="w-full" name="passwordConfirmation">
                                <Label>Password Confirmation</Label>
                                <InputGroup className="w-full">
                                    <InputGroup.Input
                                        className="w-full"
                                        type={isPasswordVisible.passwordConfirmation ? "text" : "password"}
                                        placeholder="Repeat your password"
                                    />
                                    <InputGroup.Suffix className="pe-1">
                                        <Button
                                            isIconOnly
                                            aria-label={
                                                isPasswordVisible.passwordConfirmation
                                                    ? "Hide password confirmation"
                                                    : "Show password confirmation"
                                            }
                                            size="sm"
                                            variant="ghost"
                                            onPress={() => handleVisiblePassword("passwordConfirmation")}
                                        >
                                            {isPasswordVisible.passwordConfirmation ? (
                                                <Eye className="size-4" />
                                            ) : (
                                                <EyeSlash className="size-4" />
                                            )}
                                        </Button>
                                    </InputGroup.Suffix>
                                </InputGroup>
                            </TextField>
                        </div>
                    </Card.Content>

                    <Card.Footer className="mt-6 px-8 pb-8">
                        <Button className="w-full font-semibold" type="submit">
                            Register
                        </Button>
                    </Card.Footer>
                </Form>
            </Card>
        </div>
    );
}
