"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { type Dictionary } from "@/i18n/get-dictionary"

export function ContactForm({ dictionary }: { dictionary: Dictionary['contact_page']}) {
  const { toast } = useToast();

  const formSchema = z.object({
    name: z.string().min(2, { message: dictionary.validation.name_required }),
    email: z.string().email({ message: dictionary.validation.email_invalid }),
    subject: z.string().min(5, { message: dictionary.validation.subject_required }),
    message: z.string().min(10, { message: dictionary.validation.message_required }),
  })

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: dictionary.toast_success_title,
      description: dictionary.toast_success_description,
    });
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{dictionary.form_label_name}</FormLabel>
              <FormControl>
                <Input placeholder={dictionary.form_placeholder_name} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{dictionary.form_label_email}</FormLabel>
              <FormControl>
                <Input placeholder={dictionary.form_placeholder_email} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
         <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{dictionary.form_label_subject}</FormLabel>
              <FormControl>
                <Input placeholder={dictionary.form_placeholder_subject} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{dictionary.form_label_message}</FormLabel>
              <FormControl>
                <Textarea
                  placeholder={dictionary.form_placeholder_message}
                  className="min-h-[150px]"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" className="w-full" style={{backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))"}}>
            {dictionary.form_button_submit}
        </Button>
      </form>
    </Form>
  )
}
