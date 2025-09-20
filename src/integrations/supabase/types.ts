export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      ai_preferences: {
        Row: {
          created_at: string
          glossary: Json | null
          max_creativity: number | null
          org_id: string
          safety_level: string | null
          tone: string | null
          updated_at: string
          use_private_data: boolean | null
        }
        Insert: {
          created_at?: string
          glossary?: Json | null
          max_creativity?: number | null
          org_id: string
          safety_level?: string | null
          tone?: string | null
          updated_at?: string
          use_private_data?: boolean | null
        }
        Update: {
          created_at?: string
          glossary?: Json | null
          max_creativity?: number | null
          org_id?: string
          safety_level?: string | null
          tone?: string | null
          updated_at?: string
          use_private_data?: boolean | null
        }
        Relationships: []
      }
      ai_repair_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          metadata: Json | null
          role: string
          session_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          role?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_repair_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_repair_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_repair_sessions: {
        Row: {
          created_at: string
          created_by: string
          id: string
          issue_summary: string | null
          org_id: string
          status: string
          updated_at: string
          vehicle_id: string | null
        }
        Insert: {
          created_at?: string
          created_by: string
          id?: string
          issue_summary?: string | null
          org_id: string
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          issue_summary?: string | null
          org_id?: string
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_repair_sessions_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_repair_sessions_vehicle_fk"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "auto_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      "Akin's Business Center": {
        Row: {
          content: string | null
          created_at: string
          id: number
        }
        Insert: {
          content?: string | null
          created_at?: string
          id?: number
        }
        Update: {
          content?: string | null
          created_at?: string
          id?: number
        }
        Relationships: []
      }
      analytics_events: {
        Row: {
          created_at: string | null
          data: Json | null
          event_type: string
          id: string
          page_path: string | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          data?: Json | null
          event_type: string
          id?: string
          page_path?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          event_type?: string
          id?: string
          page_path?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      api_keys: {
        Row: {
          created_at: string
          created_by: string | null
          expires_at: string | null
          hashed_token: string
          id: string
          ip_allowlist: string[]
          last_used_at: string | null
          name: string
          org_id: string
          prefix: string
          scopes: string[]
          status: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          hashed_token: string
          id?: string
          ip_allowlist?: string[]
          last_used_at?: string | null
          name: string
          org_id: string
          prefix: string
          scopes?: string[]
          status?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          hashed_token?: string
          id?: string
          ip_allowlist?: string[]
          last_used_at?: string | null
          name?: string
          org_id?: string
          prefix?: string
          scopes?: string[]
          status?: string
        }
        Relationships: []
      }
      appointments: {
        Row: {
          appointment_date: string
          appointment_time: string
          appointment_type: string
          created_at: string
          created_by: string | null
          doctor_id: string | null
          duration: number
          id: string
          notes: string | null
          patient_id: string
          status: string
          updated_at: string
        }
        Insert: {
          appointment_date: string
          appointment_time: string
          appointment_type: string
          created_at?: string
          created_by?: string | null
          doctor_id?: string | null
          duration?: number
          id?: string
          notes?: string | null
          patient_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          appointment_date?: string
          appointment_time?: string
          appointment_type?: string
          created_at?: string
          created_by?: string | null
          doctor_id?: string | null
          duration?: number
          id?: string
          notes?: string | null
          patient_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "appointments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_doctor_id_fkey"
            columns: ["doctor_id"]
            isOneToOne: false
            referencedRelation: "doctors"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "appointments_patient_id_fkey"
            columns: ["patient_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance: {
        Row: {
          created_at: string
          id: string
          member_id: string
          notes: string | null
          present: boolean | null
          service_date: string
          service_type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          member_id: string
          notes?: string | null
          present?: boolean | null
          service_date: string
          service_type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          member_id?: string
          notes?: string | null
          present?: boolean | null
          service_date?: string
          service_type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          id: string
          ip_address: string | null
          new_values: Json | null
          old_values: Json | null
          resource_id: string | null
          resource_type: string
          user_agent: string | null
          user_id: string
        }
        Insert: {
          action: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          resource_id?: string | null
          resource_type: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          new_values?: Json | null
          old_values?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      auto_appointments: {
        Row: {
          created_at: string
          created_by: string | null
          customer_id: string | null
          duration_minutes: number
          id: string
          notes: string | null
          org_id: string
          scheduled_at: string
          status: string
          updated_at: string
          vehicle_id: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          duration_minutes?: number
          id?: string
          notes?: string | null
          org_id: string
          scheduled_at: string
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          duration_minutes?: number
          id?: string
          notes?: string | null
          org_id?: string
          scheduled_at?: string
          status?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_appointments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "auto_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_appointments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_appointments_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "auto_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_customers: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          city: string | null
          country: string | null
          created_at: string
          created_by: string | null
          email: string | null
          full_name: string
          id: string
          notes: string | null
          org_id: string
          phone: string | null
          postal_code: string | null
          region: string | null
          updated_at: string
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name: string
          id?: string
          notes?: string | null
          org_id: string
          phone?: string | null
          postal_code?: string | null
          region?: string | null
          updated_at?: string
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          full_name?: string
          id?: string
          notes?: string | null
          org_id?: string
          phone?: string | null
          postal_code?: string | null
          region?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_customers_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_diagnostic_sessions: {
        Row: {
          ai_result: Json | null
          codes: string[]
          created_at: string
          id: string
          org_id: string
          symptoms: string | null
          updated_at: string
          user_id: string
          vehicle_make: string | null
          vehicle_mileage: number | null
          vehicle_model: string | null
          vehicle_year: number | null
        }
        Insert: {
          ai_result?: Json | null
          codes: string[]
          created_at?: string
          id?: string
          org_id: string
          symptoms?: string | null
          updated_at?: string
          user_id: string
          vehicle_make?: string | null
          vehicle_mileage?: number | null
          vehicle_model?: string | null
          vehicle_year?: number | null
        }
        Update: {
          ai_result?: Json | null
          codes?: string[]
          created_at?: string
          id?: string
          org_id?: string
          symptoms?: string | null
          updated_at?: string
          user_id?: string
          vehicle_make?: string | null
          vehicle_mileage?: number | null
          vehicle_model?: string | null
          vehicle_year?: number | null
        }
        Relationships: []
      }
      auto_estimate_items: {
        Row: {
          created_at: string
          description: string
          estimate_id: string
          id: string
          kind: string
          line_total: number | null
          quantity: number
          tax_rate: number | null
          unit_price: number
        }
        Insert: {
          created_at?: string
          description: string
          estimate_id: string
          id?: string
          kind?: string
          line_total?: number | null
          quantity?: number
          tax_rate?: number | null
          unit_price?: number
        }
        Update: {
          created_at?: string
          description?: string
          estimate_id?: string
          id?: string
          kind?: string
          line_total?: number | null
          quantity?: number
          tax_rate?: number | null
          unit_price?: number
        }
        Relationships: []
      }
      auto_estimates: {
        Row: {
          approval_status: string
          approved_at: string | null
          approved_by: string | null
          created_at: string
          currency: string
          customer_id: string | null
          estimate_date: string
          estimate_number: string | null
          id: string
          notes: string | null
          org_id: string
          status: string
          subtotal: number
          tax: number | null
          tax_breakdown: Json | null
          tax_total: number
          total: number
          updated_at: string
          valid_until: string | null
          vehicle_id: string | null
        }
        Insert: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          currency?: string
          customer_id?: string | null
          estimate_date?: string
          estimate_number?: string | null
          id?: string
          notes?: string | null
          org_id: string
          status?: string
          subtotal?: number
          tax?: number | null
          tax_breakdown?: Json | null
          tax_total?: number
          total?: number
          updated_at?: string
          valid_until?: string | null
          vehicle_id?: string | null
        }
        Update: {
          approval_status?: string
          approved_at?: string | null
          approved_by?: string | null
          created_at?: string
          currency?: string
          customer_id?: string | null
          estimate_date?: string
          estimate_number?: string | null
          id?: string
          notes?: string | null
          org_id?: string
          status?: string
          subtotal?: number
          tax?: number | null
          tax_breakdown?: Json | null
          tax_total?: number
          total?: number
          updated_at?: string
          valid_until?: string | null
          vehicle_id?: string | null
        }
        Relationships: []
      }
      auto_fleet_alerts: {
        Row: {
          created_at: string
          created_by: string | null
          due_at: string | null
          fleet_id: string
          id: string
          message: string
          org_id: string
          status: string
          type: string
          updated_at: string
          vehicle_id: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          fleet_id: string
          id?: string
          message: string
          org_id: string
          status?: string
          type: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          due_at?: string | null
          fleet_id?: string
          id?: string
          message?: string
          org_id?: string
          status?: string
          type?: string
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      auto_fleet_costs: {
        Row: {
          amount: number
          category: string
          created_at: string
          created_by: string | null
          fleet_id: string
          id: string
          notes: string | null
          occurred_on: string
          org_id: string
          source: string | null
          source_id: string | null
          updated_at: string
          vehicle_id: string | null
        }
        Insert: {
          amount?: number
          category: string
          created_at?: string
          created_by?: string | null
          fleet_id: string
          id?: string
          notes?: string | null
          occurred_on?: string
          org_id: string
          source?: string | null
          source_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string
          created_by?: string | null
          fleet_id?: string
          id?: string
          notes?: string | null
          occurred_on?: string
          org_id?: string
          source?: string | null
          source_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      auto_fleet_drivers: {
        Row: {
          active: boolean
          created_at: string
          email: string | null
          fleet_id: string
          full_name: string
          id: string
          license_number: string | null
          notes: string | null
          org_id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          email?: string | null
          fleet_id: string
          full_name: string
          id?: string
          license_number?: string | null
          notes?: string | null
          org_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string | null
          fleet_id?: string
          full_name?: string
          id?: string
          license_number?: string | null
          notes?: string | null
          org_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      auto_fleet_vehicle_drivers: {
        Row: {
          active: boolean
          assigned_at: string
          created_at: string
          driver_id: string
          fleet_id: string
          id: string
          org_id: string
          unassigned_at: string | null
          updated_at: string
          vehicle_id: string
        }
        Insert: {
          active?: boolean
          assigned_at?: string
          created_at?: string
          driver_id: string
          fleet_id: string
          id?: string
          org_id: string
          unassigned_at?: string | null
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          active?: boolean
          assigned_at?: string
          created_at?: string
          driver_id?: string
          fleet_id?: string
          id?: string
          org_id?: string
          unassigned_at?: string | null
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      auto_fleet_vehicles: {
        Row: {
          assigned_driver_id: string | null
          created_at: string
          fleet_id: string
          insurance_expiry: string | null
          insurance_policy: string | null
          notes: string | null
          org_id: string | null
          status: string
          updated_at: string
          vehicle_id: string
          warranty_expiry: string | null
        }
        Insert: {
          assigned_driver_id?: string | null
          created_at?: string
          fleet_id: string
          insurance_expiry?: string | null
          insurance_policy?: string | null
          notes?: string | null
          org_id?: string | null
          status?: string
          updated_at?: string
          vehicle_id: string
          warranty_expiry?: string | null
        }
        Update: {
          assigned_driver_id?: string | null
          created_at?: string
          fleet_id?: string
          insurance_expiry?: string | null
          insurance_policy?: string | null
          notes?: string | null
          org_id?: string | null
          status?: string
          updated_at?: string
          vehicle_id?: string
          warranty_expiry?: string | null
        }
        Relationships: []
      }
      auto_fleets: {
        Row: {
          account_manager_id: string | null
          address_line1: string | null
          address_line2: string | null
          billing_terms: string | null
          city: string | null
          company_name: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          created_by: string | null
          id: string
          name: string
          notes: string | null
          org_id: string
          postal_code: string | null
          region: string | null
          updated_at: string
        }
        Insert: {
          account_manager_id?: string | null
          address_line1?: string | null
          address_line2?: string | null
          billing_terms?: string | null
          city?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          notes?: string | null
          org_id: string
          postal_code?: string | null
          region?: string | null
          updated_at?: string
        }
        Update: {
          account_manager_id?: string | null
          address_line1?: string | null
          address_line2?: string | null
          billing_terms?: string | null
          city?: string | null
          company_name?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          notes?: string | null
          org_id?: string
          postal_code?: string | null
          region?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      auto_invoice_items: {
        Row: {
          description: string
          id: string
          invoice_id: string
          line_total: number | null
          quantity: number
          tax_rate: number | null
          unit_price: number
        }
        Insert: {
          description: string
          id?: string
          invoice_id: string
          line_total?: number | null
          quantity?: number
          tax_rate?: number | null
          unit_price?: number
        }
        Update: {
          description?: string
          id?: string
          invoice_id?: string
          line_total?: number | null
          quantity?: number
          tax_rate?: number | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "auto_invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "auto_invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_invoices: {
        Row: {
          balance_due: number
          created_at: string
          due_date: string | null
          id: string
          invoice_number: string
          issue_date: string
          org_id: string
          repair_order_id: string | null
          status: string
          subtotal: number
          tax_total: number
          total: number
          updated_at: string
        }
        Insert: {
          balance_due?: number
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_number: string
          issue_date?: string
          org_id: string
          repair_order_id?: string | null
          status?: string
          subtotal?: number
          tax_total?: number
          total?: number
          updated_at?: string
        }
        Update: {
          balance_due?: number
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_number?: string
          issue_date?: string
          org_id?: string
          repair_order_id?: string | null
          status?: string
          subtotal?: number
          tax_total?: number
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_invoices_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_invoices_repair_order_id_fkey"
            columns: ["repair_order_id"]
            isOneToOne: false
            referencedRelation: "auto_repair_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_locations: {
        Row: {
          active: boolean
          code: string | null
          created_at: string
          id: string
          name: string
          org_id: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          code?: string | null
          created_at?: string
          id?: string
          name: string
          org_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          code?: string | null
          created_at?: string
          id?: string
          name?: string
          org_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      auto_oem_integrations: {
        Row: {
          api_key: string | null
          api_url: string | null
          created_at: string
          id: string
          org_id: string
          status: string
          updated_at: string
          vendor: string
        }
        Insert: {
          api_key?: string | null
          api_url?: string | null
          created_at?: string
          id?: string
          org_id: string
          status?: string
          updated_at?: string
          vendor: string
        }
        Update: {
          api_key?: string | null
          api_url?: string | null
          created_at?: string
          id?: string
          org_id?: string
          status?: string
          updated_at?: string
          vendor?: string
        }
        Relationships: []
      }
      auto_org_members: {
        Row: {
          created_at: string
          id: string
          invited_at: string | null
          joined_at: string | null
          org_id: string
          role: Database["public"]["Enums"]["auto_org_role"]
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          invited_at?: string | null
          joined_at?: string | null
          org_id: string
          role?: Database["public"]["Enums"]["auto_org_role"]
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          invited_at?: string | null
          joined_at?: string | null
          org_id?: string
          role?: Database["public"]["Enums"]["auto_org_role"]
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_org_members_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_orgs: {
        Row: {
          country: string
          created_at: string
          created_by: string
          id: string
          locale: string
          name: string
          tax_config: Json | null
          tax_number: string | null
          timezone: string
          updated_at: string
        }
        Insert: {
          country?: string
          created_at?: string
          created_by: string
          id?: string
          locale?: string
          name: string
          tax_config?: Json | null
          tax_number?: string | null
          timezone?: string
          updated_at?: string
        }
        Update: {
          country?: string
          created_at?: string
          created_by?: string
          id?: string
          locale?: string
          name?: string
          tax_config?: Json | null
          tax_number?: string | null
          timezone?: string
          updated_at?: string
        }
        Relationships: []
      }
      auto_part_batches: {
        Row: {
          batch_number: string | null
          created_at: string
          expiry_date: string | null
          id: string
          location_id: string | null
          org_id: string
          part_id: string
          quantity: number
          updated_at: string
        }
        Insert: {
          batch_number?: string | null
          created_at?: string
          expiry_date?: string | null
          id?: string
          location_id?: string | null
          org_id: string
          part_id: string
          quantity?: number
          updated_at?: string
        }
        Update: {
          batch_number?: string | null
          created_at?: string
          expiry_date?: string | null
          id?: string
          location_id?: string | null
          org_id?: string
          part_id?: string
          quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_batches_location"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "auto_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_batches_part"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_part_compatibility: {
        Row: {
          created_at: string
          id: string
          make: string
          model: string
          notes: string | null
          org_id: string
          part_id: string
          updated_at: string
          year_end: number | null
          year_start: number | null
        }
        Insert: {
          created_at?: string
          id?: string
          make: string
          model: string
          notes?: string | null
          org_id: string
          part_id: string
          updated_at?: string
          year_end?: number | null
          year_start?: number | null
        }
        Update: {
          created_at?: string
          id?: string
          make?: string
          model?: string
          notes?: string | null
          org_id?: string
          part_id?: string
          updated_at?: string
          year_end?: number | null
          year_start?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_part_compatibility_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_part_location_stock: {
        Row: {
          id: string
          location_id: string
          org_id: string
          part_id: string
          quantity: number
          updated_at: string
        }
        Insert: {
          id?: string
          location_id: string
          org_id: string
          part_id: string
          quantity?: number
          updated_at?: string
        }
        Update: {
          id?: string
          location_id?: string
          org_id?: string
          part_id?: string
          quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "fk_pls_location"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "auto_locations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_pls_part"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_part_movements: {
        Row: {
          batch_id: string | null
          created_at: string
          created_by: string
          id: string
          location_id: string | null
          notes: string | null
          org_id: string
          part_id: string
          quantity: number
          ref_id: string | null
          ref_type: string | null
          type: string
        }
        Insert: {
          batch_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          location_id?: string | null
          notes?: string | null
          org_id: string
          part_id: string
          quantity: number
          ref_id?: string | null
          ref_type?: string | null
          type: string
        }
        Update: {
          batch_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          location_id?: string | null
          notes?: string | null
          org_id?: string
          part_id?: string
          quantity?: number
          ref_id?: string | null
          ref_type?: string | null
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_part_movements_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_apm_batch"
            columns: ["batch_id"]
            isOneToOne: false
            referencedRelation: "auto_part_batches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fk_apm_location"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "auto_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_part_returns: {
        Row: {
          created_at: string
          created_by: string
          id: string
          org_id: string
          part_id: string
          processed_at: string | null
          quantity: number
          reason: string | null
          ref_id: string | null
          ref_type: string | null
          status: string
        }
        Insert: {
          created_at?: string
          created_by?: string
          id?: string
          org_id: string
          part_id: string
          processed_at?: string | null
          quantity: number
          reason?: string | null
          ref_id?: string | null
          ref_type?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          id?: string
          org_id?: string
          part_id?: string
          processed_at?: string | null
          quantity?: number
          reason?: string | null
          ref_id?: string | null
          ref_type?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_part_returns_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_parts: {
        Row: {
          category: string
          created_at: string
          description: string | null
          discontinued: boolean
          id: string
          name: string
          org_id: string
          part_number: string | null
          quantity: number
          reorder_level: number
          reserved_quantity: number
          return_policy: string | null
          sku: string | null
          supplier: string | null
          unit_cost: number | null
          unit_price: number | null
          updated_at: string
          warranty_months: number | null
        }
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          discontinued?: boolean
          id?: string
          name: string
          org_id: string
          part_number?: string | null
          quantity?: number
          reorder_level?: number
          reserved_quantity?: number
          return_policy?: string | null
          sku?: string | null
          supplier?: string | null
          unit_cost?: number | null
          unit_price?: number | null
          updated_at?: string
          warranty_months?: number | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          discontinued?: boolean
          id?: string
          name?: string
          org_id?: string
          part_number?: string | null
          quantity?: number
          reorder_level?: number
          reserved_quantity?: number
          return_policy?: string | null
          sku?: string | null
          supplier?: string | null
          unit_cost?: number | null
          unit_price?: number | null
          updated_at?: string
          warranty_months?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_parts_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_id: string | null
          method: string
          org_id: string
          paid_at: string
          reference: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          method?: string
          org_id: string
          paid_at?: string
          reference?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string | null
          method?: string
          org_id?: string
          paid_at?: string
          reference?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "auto_invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_payments_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_purchase_order_items: {
        Row: {
          created_at: string
          description: string | null
          id: string
          line_total: number
          org_id: string
          part_id: string | null
          po_id: string
          quantity: number
          unit_cost: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          line_total?: number
          org_id: string
          part_id?: string | null
          po_id: string
          quantity?: number
          unit_cost?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          line_total?: number
          org_id?: string
          part_id?: string | null
          po_id?: string
          quantity?: number
          unit_cost?: number
        }
        Relationships: [
          {
            foreignKeyName: "auto_purchase_order_items_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_purchase_order_items_po_id_fkey"
            columns: ["po_id"]
            isOneToOne: false
            referencedRelation: "auto_purchase_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_purchase_orders: {
        Row: {
          created_at: string
          created_by: string
          expected_date: string | null
          id: string
          notes: string | null
          order_date: string
          org_id: string
          po_number: string
          received_date: string | null
          status: string
          subtotal: number
          supplier_id: string
          tax: number
          total: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string
          expected_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          org_id: string
          po_number: string
          received_date?: string | null
          status?: string
          subtotal?: number
          supplier_id: string
          tax?: number
          total?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          expected_date?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          org_id?: string
          po_number?: string
          received_date?: string | null
          status?: string
          subtotal?: number
          supplier_id?: string
          tax?: number
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_purchase_orders_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "auto_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_repair_orders: {
        Row: {
          assigned_to: string | null
          check_in_at: string | null
          check_out_at: string | null
          created_at: string
          created_by: string | null
          customer_id: string
          id: string
          notes: string | null
          odometer_in: number | null
          odometer_out: number | null
          org_id: string
          priority: string
          status: string
          updated_at: string
          vehicle_id: string
        }
        Insert: {
          assigned_to?: string | null
          check_in_at?: string | null
          check_out_at?: string | null
          created_at?: string
          created_by?: string | null
          customer_id: string
          id?: string
          notes?: string | null
          odometer_in?: number | null
          odometer_out?: number | null
          org_id: string
          priority?: string
          status?: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          assigned_to?: string | null
          check_in_at?: string | null
          check_out_at?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string
          id?: string
          notes?: string | null
          odometer_in?: number | null
          odometer_out?: number | null
          org_id?: string
          priority?: string
          status?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_repair_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "auto_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_repair_orders_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_repair_orders_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "auto_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_ro_items: {
        Row: {
          created_at: string
          description: string
          id: string
          item_type: string
          quantity: number
          repair_order_id: string
          tax_rate: number | null
          unit_price: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          item_type?: string
          quantity?: number
          repair_order_id: string
          tax_rate?: number | null
          unit_price?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          item_type?: string
          quantity?: number
          repair_order_id?: string
          tax_rate?: number | null
          unit_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_ro_items_repair_order_id_fkey"
            columns: ["repair_order_id"]
            isOneToOne: false
            referencedRelation: "auto_repair_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_service_records: {
        Row: {
          cost: number | null
          created_at: string
          created_by: string | null
          description: string
          id: string
          next_due_date: string | null
          next_due_mileage: number | null
          org_id: string
          service_date: string
          updated_at: string
          vehicle_id: string
        }
        Insert: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          next_due_date?: string | null
          next_due_mileage?: number | null
          org_id: string
          service_date: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          cost?: number | null
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          next_due_date?: string | null
          next_due_mileage?: number | null
          org_id?: string
          service_date?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: []
      }
      auto_supplier_addresses: {
        Row: {
          address_line1: string
          address_line2: string | null
          city: string | null
          country: string | null
          created_at: string
          id: string
          org_id: string
          postal_code: string | null
          state: string | null
          supplier_id: string
          type: string
          updated_at: string
        }
        Insert: {
          address_line1: string
          address_line2?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          org_id: string
          postal_code?: string | null
          state?: string | null
          supplier_id: string
          type?: string
          updated_at?: string
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          id?: string
          org_id?: string
          postal_code?: string | null
          state?: string | null
          supplier_id?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_supplier_addresses_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "auto_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_supplier_contacts: {
        Row: {
          created_at: string
          email: string | null
          id: string
          is_primary: boolean
          name: string
          org_id: string
          phone: string | null
          preferences: Json | null
          role: string | null
          supplier_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          name: string
          org_id: string
          phone?: string | null
          preferences?: Json | null
          role?: string | null
          supplier_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          id?: string
          is_primary?: boolean
          name?: string
          org_id?: string
          phone?: string | null
          preferences?: Json | null
          role?: string | null
          supplier_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_supplier_contacts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "auto_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_supplier_parts: {
        Row: {
          cost_price: number | null
          created_at: string
          id: string
          lead_time_days: number | null
          org_id: string
          part_id: string
          primary_supplier: boolean
          supplier_id: string
          supplier_sku: string | null
          updated_at: string
        }
        Insert: {
          cost_price?: number | null
          created_at?: string
          id?: string
          lead_time_days?: number | null
          org_id: string
          part_id: string
          primary_supplier?: boolean
          supplier_id: string
          supplier_sku?: string | null
          updated_at?: string
        }
        Update: {
          cost_price?: number | null
          created_at?: string
          id?: string
          lead_time_days?: number | null
          org_id?: string
          part_id?: string
          primary_supplier?: boolean
          supplier_id?: string
          supplier_sku?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_supplier_parts_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_supplier_parts_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "auto_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_suppliers: {
        Row: {
          active: boolean
          contact_info: Json | null
          created_at: string
          id: string
          lead_time_days: number | null
          name: string
          org_id: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          contact_info?: Json | null
          created_at?: string
          id?: string
          lead_time_days?: number | null
          name: string
          org_id: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          contact_info?: Json | null
          created_at?: string
          id?: string
          lead_time_days?: number | null
          name?: string
          org_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      auto_technician_assignments: {
        Row: {
          appointment_id: string | null
          created_at: string
          end_ts: string
          id: string
          org_id: string
          ref_id: string | null
          ref_type: string | null
          start_ts: string
          status: string | null
          technician_id: string
          title: string | null
          updated_at: string
        }
        Insert: {
          appointment_id?: string | null
          created_at?: string
          end_ts: string
          id?: string
          org_id: string
          ref_id?: string | null
          ref_type?: string | null
          start_ts: string
          status?: string | null
          technician_id: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          appointment_id?: string | null
          created_at?: string
          end_ts?: string
          id?: string
          org_id?: string
          ref_id?: string | null
          ref_type?: string | null
          start_ts?: string
          status?: string | null
          technician_id?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_technician_assignments_appointment_id_fkey"
            columns: ["appointment_id"]
            isOneToOne: false
            referencedRelation: "auto_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_technician_assignments_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "auto_technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_technician_availability: {
        Row: {
          created_at: string
          end_ts: string
          id: string
          notes: string | null
          org_id: string
          start_ts: string
          technician_id: string
          type: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          end_ts: string
          id?: string
          notes?: string | null
          org_id: string
          start_ts: string
          technician_id: string
          type?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          end_ts?: string
          id?: string
          notes?: string | null
          org_id?: string
          start_ts?: string
          technician_id?: string
          type?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_technician_availability_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "auto_technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_technician_certifications: {
        Row: {
          acquired_at: string | null
          created_at: string
          expires_at: string | null
          id: string
          issuer: string | null
          name: string
          org_id: string
          status: string | null
          technician_id: string
          updated_at: string
        }
        Insert: {
          acquired_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          issuer?: string | null
          name: string
          org_id: string
          status?: string | null
          technician_id: string
          updated_at?: string
        }
        Update: {
          acquired_at?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          issuer?: string | null
          name?: string
          org_id?: string
          status?: string | null
          technician_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_technician_certifications_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "auto_technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_technician_performance: {
        Row: {
          avg_completion_minutes: number | null
          created_at: string
          customer_rating: number | null
          id: string
          jobs_completed: number
          org_id: string
          period_end: string
          period_start: string
          technician_id: string
        }
        Insert: {
          avg_completion_minutes?: number | null
          created_at?: string
          customer_rating?: number | null
          id?: string
          jobs_completed?: number
          org_id: string
          period_end: string
          period_start: string
          technician_id: string
        }
        Update: {
          avg_completion_minutes?: number | null
          created_at?: string
          customer_rating?: number | null
          id?: string
          jobs_completed?: number
          org_id?: string
          period_end?: string
          period_start?: string
          technician_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_technician_performance_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "auto_technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_technician_skills: {
        Row: {
          created_at: string
          id: string
          level: string | null
          name: string
          org_id: string
          technician_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          level?: string | null
          name: string
          org_id: string
          technician_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: string | null
          name?: string
          org_id?: string
          technician_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_technician_skills_technician_id_fkey"
            columns: ["technician_id"]
            isOneToOne: false
            referencedRelation: "auto_technicians"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_technicians: {
        Row: {
          active: boolean
          created_at: string
          email: string | null
          full_name: string
          hire_date: string | null
          hourly_rate: number | null
          id: string
          notes: string | null
          org_id: string
          phone: string | null
          status: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          created_at?: string
          email?: string | null
          full_name: string
          hire_date?: string | null
          hourly_rate?: number | null
          id?: string
          notes?: string | null
          org_id: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          email?: string | null
          full_name?: string
          hire_date?: string | null
          hourly_rate?: number | null
          id?: string
          notes?: string | null
          org_id?: string
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      auto_vehicles: {
        Row: {
          body_type: string | null
          color: string | null
          color_primary: string | null
          color_secondary: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          engine_capacity: string | null
          engine_type: string | null
          fuel_type: string | null
          id: string
          image_url: string | null
          license_plate: string | null
          make: string | null
          mileage: number | null
          model: string | null
          notes: string | null
          odometer_unit: string | null
          org_id: string
          registration_number: string | null
          service_plan: string | null
          status: string
          supplier_id: string | null
          transmission: string | null
          trim: string | null
          updated_at: string
          vin: string | null
          warranty_end: string | null
          warranty_start: string | null
          year: number | null
        }
        Insert: {
          body_type?: string | null
          color?: string | null
          color_primary?: string | null
          color_secondary?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          engine_capacity?: string | null
          engine_type?: string | null
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          license_plate?: string | null
          make?: string | null
          mileage?: number | null
          model?: string | null
          notes?: string | null
          odometer_unit?: string | null
          org_id: string
          registration_number?: string | null
          service_plan?: string | null
          status?: string
          supplier_id?: string | null
          transmission?: string | null
          trim?: string | null
          updated_at?: string
          vin?: string | null
          warranty_end?: string | null
          warranty_start?: string | null
          year?: number | null
        }
        Update: {
          body_type?: string | null
          color?: string | null
          color_primary?: string | null
          color_secondary?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          engine_capacity?: string | null
          engine_type?: string | null
          fuel_type?: string | null
          id?: string
          image_url?: string | null
          license_plate?: string | null
          make?: string | null
          mileage?: number | null
          model?: string | null
          notes?: string | null
          odometer_unit?: string | null
          org_id?: string
          registration_number?: string | null
          service_plan?: string | null
          status?: string
          supplier_id?: string | null
          transmission?: string | null
          trim?: string | null
          updated_at?: string
          vin?: string | null
          warranty_end?: string | null
          warranty_start?: string | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "auto_vehicles_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "auto_customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_vehicles_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      auto_warranty_claims: {
        Row: {
          claim_date: string
          created_at: string
          created_by: string
          decision_date: string | null
          id: string
          notes: string | null
          org_id: string
          part_id: string
          refund_amount: number | null
          replacement_provided: boolean | null
          resolution: string | null
          rma_number: string | null
          status: string
          supplier_id: string | null
          updated_at: string
        }
        Insert: {
          claim_date?: string
          created_at?: string
          created_by?: string
          decision_date?: string | null
          id?: string
          notes?: string | null
          org_id: string
          part_id: string
          refund_amount?: number | null
          replacement_provided?: boolean | null
          resolution?: string | null
          rma_number?: string | null
          status?: string
          supplier_id?: string | null
          updated_at?: string
        }
        Update: {
          claim_date?: string
          created_at?: string
          created_by?: string
          decision_date?: string | null
          id?: string
          notes?: string | null
          org_id?: string
          part_id?: string
          refund_amount?: number | null
          replacement_provided?: boolean | null
          resolution?: string | null
          rma_number?: string | null
          status?: string
          supplier_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "auto_warranty_claims_part_id_fkey"
            columns: ["part_id"]
            isOneToOne: false
            referencedRelation: "auto_parts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "auto_warranty_claims_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "auto_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      automated_tasks: {
        Row: {
          assigned_to: string | null
          client_id: string
          completed_at: string | null
          created_at: string | null
          due_date: string | null
          id: string
          is_automated: boolean | null
          notes: string | null
          priority: string | null
          reminder_date: string | null
          status: string
          task_description: string | null
          task_title: string
          task_type: string
          trigger_condition: string | null
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          client_id: string
          completed_at?: string | null
          created_at?: string | null
          due_date?: string | null
          id?: string
          is_automated?: boolean | null
          notes?: string | null
          priority?: string | null
          reminder_date?: string | null
          status?: string
          task_description?: string | null
          task_title: string
          task_type: string
          trigger_condition?: string | null
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          client_id?: string
          completed_at?: string | null
          created_at?: string | null
          due_date?: string | null
          id?: string
          is_automated?: boolean | null
          notes?: string | null
          priority?: string | null
          reminder_date?: string | null
          status?: string
          task_description?: string | null
          task_title?: string
          task_type?: string
          trigger_condition?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automated_tasks_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "expat_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_actions: {
        Row: {
          config: Json | null
          created_at: string
          id: string
          order_index: number
          rule_id: string
          type: string
          updated_at: string
        }
        Insert: {
          config?: Json | null
          created_at?: string
          id?: string
          order_index?: number
          rule_id: string
          type: string
          updated_at?: string
        }
        Update: {
          config?: Json | null
          created_at?: string
          id?: string
          order_index?: number
          rule_id?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      automation_executions: {
        Row: {
          error_message: string | null
          executed_at: string | null
          execution_results: Json | null
          id: string
          status: string | null
          tenant_id: string
          trigger_data: Json | null
          workflow_id: string
        }
        Insert: {
          error_message?: string | null
          executed_at?: string | null
          execution_results?: Json | null
          id?: string
          status?: string | null
          tenant_id: string
          trigger_data?: Json | null
          workflow_id: string
        }
        Update: {
          error_message?: string | null
          executed_at?: string | null
          execution_results?: Json | null
          id?: string
          status?: string | null
          tenant_id?: string
          trigger_data?: Json | null
          workflow_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_executions_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_executions_workflow_id_fkey"
            columns: ["workflow_id"]
            isOneToOne: false
            referencedRelation: "automation_workflows"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_rules: {
        Row: {
          conditions: Json | null
          created_at: string
          enabled: boolean
          id: string
          name: string
          org_id: string
          trigger: string
          updated_at: string
        }
        Insert: {
          conditions?: Json | null
          created_at?: string
          enabled?: boolean
          id?: string
          name: string
          org_id: string
          trigger: string
          updated_at?: string
        }
        Update: {
          conditions?: Json | null
          created_at?: string
          enabled?: boolean
          id?: string
          name?: string
          org_id?: string
          trigger?: string
          updated_at?: string
        }
        Relationships: []
      }
      automation_workflows: {
        Row: {
          actions: Json | null
          created_at: string | null
          created_by: string
          description: string | null
          execution_count: number | null
          id: string
          is_active: boolean | null
          last_executed_at: string | null
          name: string
          tenant_id: string
          trigger_conditions: Json | null
          trigger_event: string
          updated_at: string | null
        }
        Insert: {
          actions?: Json | null
          created_at?: string | null
          created_by: string
          description?: string | null
          execution_count?: number | null
          id?: string
          is_active?: boolean | null
          last_executed_at?: string | null
          name: string
          tenant_id: string
          trigger_conditions?: Json | null
          trigger_event: string
          updated_at?: string | null
        }
        Update: {
          actions?: Json | null
          created_at?: string | null
          created_by?: string
          description?: string | null
          execution_count?: number | null
          id?: string
          is_active?: boolean | null
          last_executed_at?: string | null
          name?: string
          tenant_id?: string
          trigger_conditions?: Json | null
          trigger_event?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "automation_workflows_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_workflows_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      backup_settings: {
        Row: {
          created_at: string
          frequency: string
          include_tables: string[]
          notify_emails: string[]
          org_id: string
          retention_days: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          frequency?: string
          include_tables?: string[]
          notify_emails?: string[]
          org_id: string
          retention_days?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          frequency?: string
          include_tables?: string[]
          notify_emails?: string[]
          org_id?: string
          retention_days?: number
          updated_at?: string
        }
        Relationships: []
      }
      backups: {
        Row: {
          created_at: string
          file_path: string | null
          id: string
          org_id: string
          size: number | null
          status: string
        }
        Insert: {
          created_at?: string
          file_path?: string | null
          id?: string
          org_id: string
          size?: number | null
          status?: string
        }
        Update: {
          created_at?: string
          file_path?: string | null
          id?: string
          org_id?: string
          size?: number | null
          status?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          sender: string
          session_id: string
          user_id: string | null
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          sender: string
          session_id: string
          user_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          sender?: string
          session_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          created_at: string
          escalated: boolean
          id: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          escalated?: boolean
          id?: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          escalated?: boolean
          id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      church_events: {
        Row: {
          capacity: number | null
          created_at: string
          created_by: string
          description: string | null
          event_date: string
          id: string
          location: string | null
          registered_count: number | null
          status: string | null
          title: string
          updated_at: string
        }
        Insert: {
          capacity?: number | null
          created_at?: string
          created_by: string
          description?: string | null
          event_date: string
          id?: string
          location?: string | null
          registered_count?: number | null
          status?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          capacity?: number | null
          created_at?: string
          created_by?: string
          description?: string | null
          event_date?: string
          id?: string
          location?: string | null
          registered_count?: number | null
          status?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      church_locations: {
        Row: {
          address: string | null
          city: string | null
          contact_email: string | null
          contact_phone: string | null
          country: string | null
          created_at: string
          id: string
          name: string
          pastor_name: string | null
          updated_at: string
        }
        Insert: {
          address?: string | null
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          id?: string
          name: string
          pastor_name?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country?: string | null
          created_at?: string
          id?: string
          name?: string
          pastor_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      client_messages: {
        Row: {
          attachment_count: number | null
          client_id: string
          created_at: string | null
          has_attachments: boolean | null
          id: string
          is_read: boolean | null
          is_urgent: boolean | null
          message_content: string
          message_type: string | null
          parent_message_id: string | null
          sender_id: string
          subject: string | null
        }
        Insert: {
          attachment_count?: number | null
          client_id: string
          created_at?: string | null
          has_attachments?: boolean | null
          id?: string
          is_read?: boolean | null
          is_urgent?: boolean | null
          message_content: string
          message_type?: string | null
          parent_message_id?: string | null
          sender_id: string
          subject?: string | null
        }
        Update: {
          attachment_count?: number | null
          client_id?: string
          created_at?: string | null
          has_attachments?: boolean | null
          id?: string
          is_read?: boolean | null
          is_urgent?: boolean | null
          message_content?: string
          message_type?: string | null
          parent_message_id?: string | null
          sender_id?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_messages_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "expat_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "client_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      client_payments: {
        Row: {
          amount: number
          client_id: string
          created_at: string | null
          currency: string | null
          description: string | null
          id: string
          invoice_number: string | null
          myexpattaxes_payment_id: string | null
          notes: string | null
          payment_date: string
          payment_method: string
          payment_status: string
          service_package: string | null
          service_type: string
          tax_year: number | null
        }
        Insert: {
          amount: number
          client_id: string
          created_at?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          invoice_number?: string | null
          myexpattaxes_payment_id?: string | null
          notes?: string | null
          payment_date: string
          payment_method: string
          payment_status?: string
          service_package?: string | null
          service_type: string
          tax_year?: number | null
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string | null
          currency?: string | null
          description?: string | null
          id?: string
          invoice_number?: string | null
          myexpattaxes_payment_id?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: string
          payment_status?: string
          service_package?: string | null
          service_type?: string
          tax_year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "client_payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "expat_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      communications: {
        Row: {
          content: string
          created_at: string
          id: string
          message_type: string | null
          recipient_id: string | null
          recipient_type: string
          sender_id: string
          sent_at: string | null
          subject: string | null
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          message_type?: string | null
          recipient_id?: string | null
          recipient_type: string
          sender_id: string
          sent_at?: string | null
          subject?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          message_type?: string | null
          recipient_id?: string | null
          recipient_type?: string
          sender_id?: string
          sent_at?: string | null
          subject?: string | null
        }
        Relationships: []
      }
      company_branding: {
        Row: {
          accent_color: string | null
          brand_tone: string | null
          company_logo_url: string | null
          company_name: string
          created_at: string
          header_background: string | null
          id: string
          primary_color: string | null
          secondary_color: string | null
          sidebar_background: string | null
          text_color: string | null
          ui_text_overrides: Json | null
          updated_at: string
          user_id: string
        }
        Insert: {
          accent_color?: string | null
          brand_tone?: string | null
          company_logo_url?: string | null
          company_name: string
          created_at?: string
          header_background?: string | null
          id?: string
          primary_color?: string | null
          secondary_color?: string | null
          sidebar_background?: string | null
          text_color?: string | null
          ui_text_overrides?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          accent_color?: string | null
          brand_tone?: string | null
          company_logo_url?: string | null
          company_name?: string
          created_at?: string
          header_background?: string | null
          id?: string
          primary_color?: string | null
          secondary_color?: string | null
          sidebar_background?: string | null
          text_color?: string | null
          ui_text_overrides?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      compliance_gaps: {
        Row: {
          control_name: string
          created_at: string
          current_status: string
          framework: string
          gap_description: string
          id: string
          remediation_plan: string | null
          target_date: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          control_name: string
          created_at?: string
          current_status: string
          framework: string
          gap_description: string
          id?: string
          remediation_plan?: string | null
          target_date?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          control_name?: string
          created_at?: string
          current_status?: string
          framework?: string
          gap_description?: string
          id?: string
          remediation_plan?: string | null
          target_date?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      compliance_settings: {
        Row: {
          created_at: string
          data_retention_days: Json | null
          dpa_signed: boolean
          org_id: string
          pii_categories: Json | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          data_retention_days?: Json | null
          dpa_signed?: boolean
          org_id: string
          pii_categories?: Json | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_retention_days?: Json | null
          dpa_signed?: boolean
          org_id?: string
          pii_categories?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      control_effectiveness: {
        Row: {
          assessment_notes: string
          control_name: string
          created_at: string
          effectiveness_score: number
          id: string
          recommendations: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          assessment_notes: string
          control_name: string
          created_at?: string
          effectiveness_score: number
          id?: string
          recommendations?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_notes?: string
          control_name?: string
          created_at?: string
          effectiveness_score?: number
          id?: string
          recommendations?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          created_at: string
          id: string
          patient_id: string | null
          staff_id: string | null
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          patient_id?: string | null
          staff_id?: string | null
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          patient_id?: string | null
          staff_id?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      custom_roles: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_system_role: boolean | null
          name: string
          permissions: Json
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_system_role?: boolean | null
          name: string
          permissions?: Json
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_system_role?: boolean | null
          name?: string
          permissions?: Json
        }
        Relationships: []
      }
      desk_memberships: {
        Row: {
          auto_renew: boolean | null
          benefits: Json | null
          created_at: string | null
          end_date: string | null
          id: string
          is_active: boolean | null
          member_id: string
          membership_type: Database["public"]["Enums"]["membership_type"]
          monthly_fee: number | null
          preferred_desk_area: string | null
          start_date: string
          tenant_id: string
          updated_at: string | null
          workspace_id: string | null
        }
        Insert: {
          auto_renew?: boolean | null
          benefits?: Json | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          member_id: string
          membership_type: Database["public"]["Enums"]["membership_type"]
          monthly_fee?: number | null
          preferred_desk_area?: string | null
          start_date: string
          tenant_id: string
          updated_at?: string | null
          workspace_id?: string | null
        }
        Update: {
          auto_renew?: boolean | null
          benefits?: Json | null
          created_at?: string | null
          end_date?: string | null
          id?: string
          is_active?: boolean | null
          member_id?: string
          membership_type?: Database["public"]["Enums"]["membership_type"]
          monthly_fee?: number | null
          preferred_desk_area?: string | null
          start_date?: string
          tenant_id?: string
          updated_at?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "desk_memberships_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desk_memberships_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desk_memberships_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      desk_usage: {
        Row: {
          check_in_time: string | null
          check_out_time: string | null
          created_at: string | null
          desk_position: Json | null
          id: string
          membership_id: string
          tenant_id: string
          usage_date: string
          workspace_id: string
        }
        Insert: {
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string | null
          desk_position?: Json | null
          id?: string
          membership_id: string
          tenant_id: string
          usage_date: string
          workspace_id: string
        }
        Update: {
          check_in_time?: string | null
          check_out_time?: string | null
          created_at?: string | null
          desk_position?: Json | null
          id?: string
          membership_id?: string
          tenant_id?: string
          usage_date?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "desk_usage_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "desk_memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desk_usage_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "desk_usage_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      dev_projects: {
        Row: {
          client_id: string
          created_at: string | null
          deadline: string | null
          deliverables: Json | null
          description: string | null
          estimated_hours: number | null
          fixed_price: number | null
          hourly_rate: number | null
          id: string
          name: string
          production_url: string | null
          project_type: string
          repository_url: string | null
          requirements: Json | null
          staging_url: string | null
          start_date: string | null
          status: Database["public"]["Enums"]["project_status"] | null
          tech_stack: Json | null
          tenant_id: string
          updated_at: string | null
        }
        Insert: {
          client_id: string
          created_at?: string | null
          deadline?: string | null
          deliverables?: Json | null
          description?: string | null
          estimated_hours?: number | null
          fixed_price?: number | null
          hourly_rate?: number | null
          id?: string
          name: string
          production_url?: string | null
          project_type: string
          repository_url?: string | null
          requirements?: Json | null
          staging_url?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["project_status"] | null
          tech_stack?: Json | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          deadline?: string | null
          deliverables?: Json | null
          description?: string | null
          estimated_hours?: number | null
          fixed_price?: number | null
          hourly_rate?: number | null
          id?: string
          name?: string
          production_url?: string | null
          project_type?: string
          repository_url?: string | null
          requirements?: Json | null
          staging_url?: string | null
          start_date?: string | null
          status?: Database["public"]["Enums"]["project_status"] | null
          tech_stack?: Json | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "dev_projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "dev_projects_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      doctors: {
        Row: {
          bio: string | null
          created_at: string
          id: string
          specialty: string
          status: string
          updated_at: string
          user_id: string | null
        }
        Insert: {
          bio?: string | null
          created_at?: string
          id?: string
          specialty: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string
          id?: string
          specialty?: string
          status?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "doctors_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "user_profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      donations: {
        Row: {
          amount: number
          created_at: string
          donation_date: string | null
          fund_category: string | null
          id: string
          member_id: string | null
          notes: string | null
          payment_method: string | null
          updated_at: string
        }
        Insert: {
          amount: number
          created_at?: string
          donation_date?: string | null
          fund_category?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          payment_method?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          donation_date?: string | null
          fund_category?: string | null
          id?: string
          member_id?: string | null
          notes?: string | null
          payment_method?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "donations_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      eu_vat_rates: {
        Row: {
          country_code: string
          currency: string
          name: string
          standard_rate: number
        }
        Insert: {
          country_code: string
          currency: string
          name: string
          standard_rate: number
        }
        Update: {
          country_code?: string
          currency?: string
          name?: string
          standard_rate?: number
        }
        Relationships: []
      }
      event_packages: {
        Row: {
          add_ons: Json | null
          base_price: number
          created_at: string | null
          description: string | null
          id: string
          included_amenities: Json | null
          included_hours: number | null
          is_active: boolean | null
          max_capacity: number | null
          name: string
          tenant_id: string
          terms_conditions: string | null
          updated_at: string | null
        }
        Insert: {
          add_ons?: Json | null
          base_price: number
          created_at?: string | null
          description?: string | null
          id?: string
          included_amenities?: Json | null
          included_hours?: number | null
          is_active?: boolean | null
          max_capacity?: number | null
          name: string
          tenant_id: string
          terms_conditions?: string | null
          updated_at?: string | null
        }
        Update: {
          add_ons?: Json | null
          base_price?: number
          created_at?: string | null
          description?: string | null
          id?: string
          included_amenities?: Json | null
          included_hours?: number | null
          is_active?: boolean | null
          max_capacity?: number | null
          name?: string
          tenant_id?: string
          terms_conditions?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_packages_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      expat_clients: {
        Row: {
          country_of_residence: string
          created_at: string | null
          email: string
          estimated_income: number | null
          filing_stage: string
          filing_status: string
          full_name: string
          has_foreign_income: boolean | null
          id: string
          kyc_status: string
          last_sync_at: string | null
          myexpattaxes_client_id: string | null
          notes: string | null
          onboarding_status: string
          phone: string | null
          primary_citizenship: string
          priority_level: string | null
          requires_fatca: boolean | null
          requires_fbar: boolean | null
          secondary_citizenship: string | null
          tax_year: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          country_of_residence: string
          created_at?: string | null
          email: string
          estimated_income?: number | null
          filing_stage?: string
          filing_status?: string
          full_name: string
          has_foreign_income?: boolean | null
          id?: string
          kyc_status?: string
          last_sync_at?: string | null
          myexpattaxes_client_id?: string | null
          notes?: string | null
          onboarding_status?: string
          phone?: string | null
          primary_citizenship: string
          priority_level?: string | null
          requires_fatca?: boolean | null
          requires_fbar?: boolean | null
          secondary_citizenship?: string | null
          tax_year: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          country_of_residence?: string
          created_at?: string | null
          email?: string
          estimated_income?: number | null
          filing_stage?: string
          filing_status?: string
          full_name?: string
          has_foreign_income?: boolean | null
          id?: string
          kyc_status?: string
          last_sync_at?: string | null
          myexpattaxes_client_id?: string | null
          notes?: string | null
          onboarding_status?: string
          phone?: string | null
          primary_citizenship?: string
          priority_level?: string | null
          requires_fatca?: boolean | null
          requires_fbar?: boolean | null
          secondary_citizenship?: string | null
          tax_year?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      feedback_surveys: {
        Row: {
          created_at: string
          id: string
          questions: Json
          status: string
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          id?: string
          questions?: Json
          status?: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          questions?: Json
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      gdpr_requests: {
        Row: {
          created_at: string
          details: Json | null
          id: string
          processed_at: string | null
          status: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          details?: Json | null
          id?: string
          processed_at?: string | null
          status?: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          details?: Json | null
          id?: string
          processed_at?: string | null
          status?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      groups_ministries: {
        Row: {
          assistant_leader: string | null
          category_id: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_active: boolean
          leader_name: string
          location_id: string | null
          max_capacity: number | null
          meeting_schedule: string | null
          member_count: number
          name: string
          updated_at: string
        }
        Insert: {
          assistant_leader?: string | null
          category_id?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          leader_name: string
          location_id?: string | null
          max_capacity?: number | null
          meeting_schedule?: string | null
          member_count?: number
          name: string
          updated_at?: string
        }
        Update: {
          assistant_leader?: string | null
          category_id?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_active?: boolean
          leader_name?: string
          location_id?: string | null
          max_capacity?: number | null
          meeting_schedule?: string | null
          member_count?: number
          name?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "groups_ministries_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "ministry_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "groups_ministries_location_id_fkey"
            columns: ["location_id"]
            isOneToOne: false
            referencedRelation: "church_locations"
            referencedColumns: ["id"]
          },
        ]
      }
      implementation_plans: {
        Row: {
          created_at: string
          framework: string
          id: string
          phase: string
          progress_percentage: number
          project_name: string
          start_date: string | null
          status: string
          target_date: string | null
          tasks: Json
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          framework: string
          id?: string
          phase: string
          progress_percentage?: number
          project_name: string
          start_date?: string | null
          status?: string
          target_date?: string | null
          tasks?: Json
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          framework?: string
          id?: string
          phase?: string
          progress_percentage?: number
          project_name?: string
          start_date?: string | null
          status?: string
          target_date?: string | null
          tasks?: Json
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      integration_connections: {
        Row: {
          config: Json
          connector_key: string
          created_at: string
          display_name: string
          id: string
          last_checked_at: string | null
          last_error: string | null
          org_id: string
          status: string
          updated_at: string
        }
        Insert: {
          config?: Json
          connector_key: string
          created_at?: string
          display_name: string
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          org_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          config?: Json
          connector_key?: string
          created_at?: string
          display_name?: string
          id?: string
          last_checked_at?: string | null
          last_error?: string | null
          org_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      integration_credentials: {
        Row: {
          connection_id: string
          created_at: string
          id: string
          key: string
          org_id: string
          updated_at: string
          value: string
        }
        Insert: {
          connection_id: string
          created_at?: string
          id?: string
          key: string
          org_id: string
          updated_at?: string
          value: string
        }
        Update: {
          connection_id?: string
          created_at?: string
          id?: string
          key?: string
          org_id?: string
          updated_at?: string
          value?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_credentials_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      integration_jobs: {
        Row: {
          attempts: number
          connection_id: string | null
          created_at: string
          id: string
          last_error: string | null
          max_attempts: number
          org_id: string
          payload: Json
          scheduled_at: string
          status: string
          type: string
          updated_at: string
        }
        Insert: {
          attempts?: number
          connection_id?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          max_attempts?: number
          org_id: string
          payload?: Json
          scheduled_at?: string
          status?: string
          type: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          connection_id?: string | null
          created_at?: string
          id?: string
          last_error?: string | null
          max_attempts?: number
          org_id?: string
          payload?: Json
          scheduled_at?: string
          status?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      integration_logs: {
        Row: {
          connection_id: string | null
          created_at: string
          details: Json
          id: string
          level: string
          message: string
          org_id: string
          source: string
          status_code: number | null
        }
        Insert: {
          connection_id?: string | null
          created_at?: string
          details?: Json
          id?: string
          level?: string
          message: string
          org_id: string
          source: string
          status_code?: number | null
        }
        Update: {
          connection_id?: string | null
          created_at?: string
          details?: Json
          id?: string
          level?: string
          message?: string
          org_id?: string
          source?: string
          status_code?: number | null
        }
        Relationships: []
      }
      integration_webhooks: {
        Row: {
          active: boolean
          connection_id: string | null
          created_at: string
          id: string
          name: string
          org_id: string
          secret: string | null
          updated_at: string
        }
        Insert: {
          active?: boolean
          connection_id?: string | null
          created_at?: string
          id?: string
          name: string
          org_id: string
          secret?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          connection_id?: string | null
          created_at?: string
          id?: string
          name?: string
          org_id?: string
          secret?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "integration_webhooks_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "integration_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_categories: {
        Row: {
          description: string | null
          id: string
          name: string
        }
        Insert: {
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      inventory_items: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          expiry_date: string | null
          id: string
          min_stock_level: number
          name: string
          price: number | null
          quantity: number
          sku: string | null
          unit: string
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          expiry_date?: string | null
          id?: string
          min_stock_level?: number
          name: string
          price?: number | null
          quantity?: number
          sku?: string | null
          unit?: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          expiry_date?: string | null
          id?: string
          min_stock_level?: number
          name?: string
          price?: number | null
          quantity?: number
          sku?: string | null
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "inventory_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          amount: number
          description: string
          id: string
          invoice_id: string
          quantity: number
          treatment_id: string | null
          unit_price: number
        }
        Insert: {
          amount: number
          description: string
          id?: string
          invoice_id: string
          quantity?: number
          treatment_id?: string | null
          unit_price: number
        }
        Update: {
          amount?: number
          description?: string
          id?: string
          invoice_id?: string
          quantity?: number
          treatment_id?: string | null
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string
          due_date: string
          id: string
          invoice_number: string
          issue_date: string
          patient_id: string
          status: string
          tax_amount: number
          total_amount: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          due_date: string
          id?: string
          invoice_number: string
          issue_date?: string
          patient_id: string
          status?: string
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          due_date?: string
          id?: string
          invoice_number?: string
          issue_date?: string
          patient_id?: string
          status?: string
          tax_amount?: number
          total_amount?: number
          updated_at?: string
        }
        Relationships: []
      }
      kb_article_ratings: {
        Row: {
          article_id: string
          created_at: string
          feedback: string | null
          id: string
          rating: number
          user_id: string
        }
        Insert: {
          article_id: string
          created_at?: string
          feedback?: string | null
          id?: string
          rating: number
          user_id: string
        }
        Update: {
          article_id?: string
          created_at?: string
          feedback?: string | null
          id?: string
          rating?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kb_article_ratings_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "knowledge_base_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_base_articles: {
        Row: {
          author_id: string
          category: string | null
          content: string
          created_at: string
          excerpt: string | null
          id: string
          media: Json
          module_path: string | null
          status: string
          tags: string[]
          title: string
          updated_at: string
          views: number
        }
        Insert: {
          author_id: string
          category?: string | null
          content: string
          created_at?: string
          excerpt?: string | null
          id?: string
          media?: Json
          module_path?: string | null
          status?: string
          tags?: string[]
          title: string
          updated_at?: string
          views?: number
        }
        Update: {
          author_id?: string
          category?: string | null
          content?: string
          created_at?: string
          excerpt?: string | null
          id?: string
          media?: Json
          module_path?: string | null
          status?: string
          tags?: string[]
          title?: string
          updated_at?: string
          views?: number
        }
        Relationships: []
      }
      leads: {
        Row: {
          assigned_to: string | null
          company: string | null
          converted_at: string | null
          converted_to_client: boolean | null
          created_at: string | null
          email: string | null
          full_name: string
          id: string
          interactions: Json | null
          interests: Json | null
          job_title: string | null
          last_contact_at: string | null
          phone: string | null
          score: number | null
          source: Database["public"]["Enums"]["lead_source"]
          temperature: string | null
          tenant_id: string
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          company?: string | null
          converted_at?: string | null
          converted_to_client?: boolean | null
          created_at?: string | null
          email?: string | null
          full_name: string
          id?: string
          interactions?: Json | null
          interests?: Json | null
          job_title?: string | null
          last_contact_at?: string | null
          phone?: string | null
          score?: number | null
          source: Database["public"]["Enums"]["lead_source"]
          temperature?: string | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          company?: string | null
          converted_at?: string | null
          converted_to_client?: boolean | null
          created_at?: string | null
          email?: string | null
          full_name?: string
          id?: string
          interactions?: Json | null
          interests?: Json | null
          job_title?: string | null
          last_contact_at?: string | null
          phone?: string | null
          score?: number | null
          source?: Database["public"]["Enums"]["lead_source"]
          temperature?: string | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "leads_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      live_counters: {
        Row: {
          count: number | null
          id: string
          metadata: Json | null
          updated_at: string | null
        }
        Insert: {
          count?: number | null
          id: string
          metadata?: Json | null
          updated_at?: string | null
        }
        Update: {
          count?: number | null
          id?: string
          metadata?: Json | null
          updated_at?: string | null
        }
        Relationships: []
      }
      login_activity: {
        Row: {
          device_info: Json | null
          failure_reason: string | null
          id: string
          ip_address: unknown | null
          location_info: Json | null
          login_time: string | null
          success: boolean | null
          user_agent: string | null
          user_id: string
        }
        Insert: {
          device_info?: Json | null
          failure_reason?: string | null
          id?: string
          ip_address?: unknown | null
          location_info?: Json | null
          login_time?: string | null
          success?: boolean | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          device_info?: Json | null
          failure_reason?: string | null
          id?: string
          ip_address?: unknown | null
          location_info?: Json | null
          login_time?: string | null
          success?: boolean | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      maintenance_alerts: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          details: Json | null
          due_date: string | null
          due_mileage: number | null
          id: string
          org_id: string
          severity: string
          source: string
          status: string
          title: string
          updated_at: string
          vehicle_id: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          details?: Json | null
          due_date?: string | null
          due_mileage?: number | null
          id?: string
          org_id: string
          severity?: string
          source?: string
          status?: string
          title: string
          updated_at?: string
          vehicle_id: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          details?: Json | null
          due_date?: string | null
          due_mileage?: number | null
          id?: string
          org_id?: string
          severity?: string
          source?: string
          status?: string
          title?: string
          updated_at?: string
          vehicle_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "maintenance_alerts_vehicle_id_fkey"
            columns: ["vehicle_id"]
            isOneToOne: false
            referencedRelation: "auto_vehicles"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_campaigns: {
        Row: {
          budget: number | null
          created_at: string | null
          created_by: string
          id: string
          message_template: string | null
          metrics: Json | null
          name: string
          scheduled_at: string | null
          sent_at: string | null
          status: string | null
          target_audience: Json | null
          tenant_id: string
          type: Database["public"]["Enums"]["campaign_type"]
          updated_at: string | null
        }
        Insert: {
          budget?: number | null
          created_at?: string | null
          created_by: string
          id?: string
          message_template?: string | null
          metrics?: Json | null
          name: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string | null
          target_audience?: Json | null
          tenant_id: string
          type: Database["public"]["Enums"]["campaign_type"]
          updated_at?: string | null
        }
        Update: {
          budget?: number | null
          created_at?: string | null
          created_by?: string
          id?: string
          message_template?: string | null
          metrics?: Json | null
          name?: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string | null
          target_audience?: Json | null
          tenant_id?: string
          type?: Database["public"]["Enums"]["campaign_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "marketing_campaigns_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "marketing_campaigns_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      mechanic_training_lessons: {
        Row: {
          content_md: string | null
          created_at: string
          id: string
          media_url: string | null
          module_id: string
          order_number: number
          quiz: Json | null
          title: string
          updated_at: string
        }
        Insert: {
          content_md?: string | null
          created_at?: string
          id?: string
          media_url?: string | null
          module_id: string
          order_number: number
          quiz?: Json | null
          title: string
          updated_at?: string
        }
        Update: {
          content_md?: string | null
          created_at?: string
          id?: string
          media_url?: string | null
          module_id?: string
          order_number?: number
          quiz?: Json | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mechanic_training_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "mechanic_training_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      mechanic_training_modules: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          difficulty: string
          estimated_minutes: number | null
          id: string
          is_active: boolean
          org_id: string
          tags: string[]
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          difficulty?: string
          estimated_minutes?: number | null
          id?: string
          is_active?: boolean
          org_id: string
          tags?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          difficulty?: string
          estimated_minutes?: number | null
          id?: string
          is_active?: boolean
          org_id?: string
          tags?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "mechanic_training_modules_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      mechanic_training_progress: {
        Row: {
          completed_at: string | null
          created_at: string
          id: string
          lesson_id: string | null
          module_id: string
          org_id: string
          score: number | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string | null
          module_id: string
          org_id: string
          score?: number | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          id?: string
          lesson_id?: string | null
          module_id?: string
          org_id?: string
          score?: number | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mechanic_training_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "mechanic_training_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mechanic_training_progress_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "mechanic_training_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "mechanic_training_progress_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      media_files: {
        Row: {
          category: string | null
          created_at: string | null
          file_path: string
          file_size: number | null
          filename: string
          id: string
          is_public: boolean | null
          mime_type: string | null
          tags: string[] | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          category?: string | null
          created_at?: string | null
          file_path: string
          file_size?: number | null
          filename: string
          id?: string
          is_public?: boolean | null
          mime_type?: string | null
          tags?: string[] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string | null
          created_at?: string | null
          file_path?: string
          file_size?: number | null
          filename?: string
          id?: string
          is_public?: boolean | null
          mime_type?: string | null
          tags?: string[] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      members: {
        Row: {
          address: string | null
          birth_date: string | null
          created_at: string
          email: string | null
          emergency_contact: string | null
          family_id: string | null
          full_name: string
          id: string
          membership_date: string | null
          notes: string | null
          phone: string | null
          status: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          address?: string | null
          birth_date?: string | null
          created_at?: string
          email?: string | null
          emergency_contact?: string | null
          family_id?: string | null
          full_name: string
          id?: string
          membership_date?: string | null
          notes?: string | null
          phone?: string | null
          status?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string | null
          birth_date?: string | null
          created_at?: string
          email?: string | null
          emergency_contact?: string | null
          family_id?: string | null
          full_name?: string
          id?: string
          membership_date?: string | null
          notes?: string | null
          phone?: string | null
          status?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      messages: {
        Row: {
          content: string
          conversation_id: string
          created_at: string
          id: string
          read: boolean
          sender_id: string
          sender_type: string
        }
        Insert: {
          content: string
          conversation_id: string
          created_at?: string
          id?: string
          read?: boolean
          sender_id: string
          sender_type: string
        }
        Update: {
          content?: string
          conversation_id?: string
          created_at?: string
          id?: string
          read?: boolean
          sender_id?: string
          sender_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ministry_activity_logs: {
        Row: {
          activity_date: string
          activity_type: string
          description: string | null
          id: string
          metadata: Json | null
          ministry_id: string | null
          performed_by: string | null
          title: string
        }
        Insert: {
          activity_date?: string
          activity_type: string
          description?: string | null
          id?: string
          metadata?: Json | null
          ministry_id?: string | null
          performed_by?: string | null
          title: string
        }
        Update: {
          activity_date?: string
          activity_type?: string
          description?: string | null
          id?: string
          metadata?: Json | null
          ministry_id?: string | null
          performed_by?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "ministry_activity_logs_ministry_id_fkey"
            columns: ["ministry_id"]
            isOneToOne: false
            referencedRelation: "groups_ministries"
            referencedColumns: ["id"]
          },
        ]
      }
      ministry_categories: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
        }
        Relationships: []
      }
      mobile_devices: {
        Row: {
          created_at: string
          device_id: string | null
          device_token: string | null
          id: string
          last_seen: string
          org_id: string | null
          platform: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          device_id?: string | null
          device_token?: string | null
          id?: string
          last_seen?: string
          org_id?: string | null
          platform: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          device_id?: string | null
          device_token?: string | null
          id?: string
          last_seen?: string
          org_id?: string | null
          platform?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_rules: {
        Row: {
          category: string
          channels: string[]
          conditions: Json | null
          created_at: string
          enabled: boolean
          id: string
          org_id: string
          roles: string[]
          updated_at: string
        }
        Insert: {
          category: string
          channels?: string[]
          conditions?: Json | null
          created_at?: string
          enabled?: boolean
          id?: string
          org_id: string
          roles?: string[]
          updated_at?: string
        }
        Update: {
          category?: string
          channels?: string[]
          conditions?: Json | null
          created_at?: string
          enabled?: boolean
          id?: string
          org_id?: string
          roles?: string[]
          updated_at?: string
        }
        Relationships: []
      }
      notification_templates: {
        Row: {
          body_html: string | null
          body_text: string | null
          channel: string
          created_at: string
          enabled: boolean
          id: string
          key: string
          org_id: string
          subject: string | null
          updated_at: string
          version: number
        }
        Insert: {
          body_html?: string | null
          body_text?: string | null
          channel: string
          created_at?: string
          enabled?: boolean
          id?: string
          key: string
          org_id: string
          subject?: string | null
          updated_at?: string
          version?: number
        }
        Update: {
          body_html?: string | null
          body_text?: string | null
          channel?: string
          created_at?: string
          enabled?: boolean
          id?: string
          key?: string
          org_id?: string
          subject?: string | null
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      notifications: {
        Row: {
          created_at: string | null
          data: Json | null
          id: string
          message: string
          read: boolean | null
          title: string
          type: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message: string
          read?: boolean | null
          title: string
          type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: string
          message?: string
          read?: boolean | null
          title?: string
          type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      org_preferences: {
        Row: {
          created_at: string
          currency: string
          holidays: Json | null
          locale: string
          org_id: string
          tax_rates: Json | null
          tz: string
          units: string
          updated_at: string
          working_hours: Json | null
        }
        Insert: {
          created_at?: string
          currency?: string
          holidays?: Json | null
          locale?: string
          org_id: string
          tax_rates?: Json | null
          tz?: string
          units?: string
          updated_at?: string
          working_hours?: Json | null
        }
        Update: {
          created_at?: string
          currency?: string
          holidays?: Json | null
          locale?: string
          org_id?: string
          tax_rates?: Json | null
          tz?: string
          units?: string
          updated_at?: string
          working_hours?: Json | null
        }
        Relationships: []
      }
      org_role_permissions: {
        Row: {
          created_at: string
          effect: string
          id: string
          org_id: string
          permission_key: string
          role_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          effect?: string
          id?: string
          org_id: string
          permission_key: string
          role_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          effect?: string
          id?: string
          org_id?: string
          permission_key?: string
          role_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      org_roles: {
        Row: {
          created_at: string
          description: string | null
          id: string
          name: string
          org_id: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          name: string
          org_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          org_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          id: string
          invoice_id: string
          notes: string | null
          payment_date: string
          payment_method: string
          reference_number: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          invoice_id: string
          notes?: string | null
          payment_date?: string
          payment_method: string
          reference_number?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          invoice_id?: string
          notes?: string | null
          payment_date?: string
          payment_method?: string
          reference_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
        ]
      }
      policies: {
        Row: {
          content: string
          created_at: string
          custom_requirements: string | null
          id: string
          organization_name: string
          policy_type: string
          status: string
          title: string
          updated_at: string
          user_id: string
          version: string
        }
        Insert: {
          content: string
          created_at?: string
          custom_requirements?: string | null
          id?: string
          organization_name: string
          policy_type: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
          version?: string
        }
        Update: {
          content?: string
          created_at?: string
          custom_requirements?: string | null
          id?: string
          organization_name?: string
          policy_type?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          version?: string
        }
        Relationships: []
      }
      procedures: {
        Row: {
          created_at: string
          id: string
          purpose: string
          scope: string
          status: string
          steps: Json
          title: string
          updated_at: string
          user_id: string
          version: string
        }
        Insert: {
          created_at?: string
          id?: string
          purpose: string
          scope: string
          status?: string
          steps?: Json
          title: string
          updated_at?: string
          user_id: string
          version?: string
        }
        Update: {
          created_at?: string
          id?: string
          purpose?: string
          scope?: string
          status?: string
          steps?: Json
          title?: string
          updated_at?: string
          user_id?: string
          version?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          role: string
          specialty: string | null
          working_hours: Json | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          role: string
          specialty?: string | null
          working_hours?: Json | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          role?: string
          specialty?: string | null
          working_hours?: Json | null
        }
        Relationships: []
      }
      project_milestones: {
        Row: {
          approved_at: string | null
          approved_by: string | null
          client_approved: boolean | null
          completed_at: string | null
          completion_percentage: number | null
          created_at: string | null
          deliverables: Json | null
          description: string | null
          due_date: string | null
          id: string
          is_completed: boolean | null
          name: string
          project_id: string
          tenant_id: string
          updated_at: string | null
        }
        Insert: {
          approved_at?: string | null
          approved_by?: string | null
          client_approved?: boolean | null
          completed_at?: string | null
          completion_percentage?: number | null
          created_at?: string | null
          deliverables?: Json | null
          description?: string | null
          due_date?: string | null
          id?: string
          is_completed?: boolean | null
          name: string
          project_id: string
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          approved_at?: string | null
          approved_by?: string | null
          client_approved?: boolean | null
          completed_at?: string | null
          completion_percentage?: number | null
          created_at?: string | null
          deliverables?: Json | null
          description?: string | null
          due_date?: string | null
          id?: string
          is_completed?: boolean | null
          name?: string
          project_id?: string
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_milestones_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_milestones_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dev_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_milestones_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      project_tasks: {
        Row: {
          actual_hours: number | null
          assignee_id: string | null
          created_at: string | null
          description: string | null
          due_date: string | null
          estimated_hours: number | null
          id: string
          labels: Json | null
          milestone_id: string | null
          priority: Database["public"]["Enums"]["task_priority"] | null
          project_id: string
          sprint_id: string | null
          status: string | null
          story_points: number | null
          tenant_id: string
          title: string
          updated_at: string | null
        }
        Insert: {
          actual_hours?: number | null
          assignee_id?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          id?: string
          labels?: Json | null
          milestone_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"] | null
          project_id: string
          sprint_id?: string | null
          status?: string | null
          story_points?: number | null
          tenant_id: string
          title: string
          updated_at?: string | null
        }
        Update: {
          actual_hours?: number | null
          assignee_id?: string | null
          created_at?: string | null
          description?: string | null
          due_date?: string | null
          estimated_hours?: number | null
          id?: string
          labels?: Json | null
          milestone_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"] | null
          project_id?: string
          sprint_id?: string | null
          status?: string | null
          story_points?: number | null
          tenant_id?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_tasks_assignee_id_fkey"
            columns: ["assignee_id"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_milestone_id_fkey"
            columns: ["milestone_id"]
            isOneToOne: false
            referencedRelation: "project_milestones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "dev_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_tasks_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          created_at: string | null
          created_by: string | null
          description: string | null
          due_date: string | null
          framework: string | null
          id: number
          progress: number | null
          status: string | null
          team: Json | null
          tenant_id: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          framework?: string | null
          id?: number
          progress?: number | null
          status?: string | null
          team?: Json | null
          tenant_id?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          framework?: string | null
          id?: number
          progress?: number | null
          status?: string | null
          team?: Json | null
          tenant_id?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "projects_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      quickbooks_connections: {
        Row: {
          access_token: string
          company_id: string
          created_at: string
          expires_at: string
          id: string
          refresh_token: string
          refresh_token_expires_at: string
          token_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          access_token: string
          company_id: string
          created_at?: string
          expires_at: string
          id?: string
          refresh_token: string
          refresh_token_expires_at: string
          token_type?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          access_token?: string
          company_id?: string
          created_at?: string
          expires_at?: string
          id?: string
          refresh_token?: string
          refresh_token_expires_at?: string
          token_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      realtime_events: {
        Row: {
          created_at: string | null
          event_type: string
          id: string
          ip_address: unknown | null
          new_data: Json | null
          old_data: Json | null
          record_id: string | null
          table_name: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string | null
          event_type: string
          id?: string
          ip_address?: unknown | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          event_type?: string
          id?: string
          ip_address?: unknown | null
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string | null
          table_name?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      remediation_findings: {
        Row: {
          assignee: string
          created_at: string
          description: string
          due_date: string
          finding_title: string
          id: string
          remediation_steps: string | null
          severity: string
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assignee: string
          created_at?: string
          description: string
          due_date: string
          finding_title: string
          id?: string
          remediation_steps?: string | null
          severity: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignee?: string
          created_at?: string
          description?: string
          due_date?: string
          finding_title?: string
          id?: string
          remediation_steps?: string | null
          severity?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      report_attachments: {
        Row: {
          created_at: string
          file_name: string | null
          file_path: string
          id: string
          mime_type: string | null
          report_id: string
          size: number | null
          uploaded_by: string
        }
        Insert: {
          created_at?: string
          file_name?: string | null
          file_path: string
          id?: string
          mime_type?: string | null
          report_id: string
          size?: number | null
          uploaded_by?: string
        }
        Update: {
          created_at?: string
          file_name?: string | null
          file_path?: string
          id?: string
          mime_type?: string | null
          report_id?: string
          size?: number | null
          uploaded_by?: string
        }
        Relationships: []
      }
      report_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          internal: boolean
          report_id: string
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          internal?: boolean
          report_id: string
          user_id?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          internal?: boolean
          report_id?: string
          user_id?: string
        }
        Relationships: []
      }
      report_status_history: {
        Row: {
          changed_by: string
          created_at: string
          from_status: string | null
          id: string
          note: string | null
          report_id: string
          to_status: string
        }
        Insert: {
          changed_by?: string
          created_at?: string
          from_status?: string | null
          id?: string
          note?: string | null
          report_id: string
          to_status: string
        }
        Update: {
          changed_by?: string
          created_at?: string
          from_status?: string | null
          id?: string
          note?: string | null
          report_id?: string
          to_status?: string
        }
        Relationships: []
      }
      report_templates: {
        Row: {
          content_html: string | null
          created_at: string
          default_tags: string[] | null
          id: string
          key: string
          org_id: string
          title: string
          updated_at: string
        }
        Insert: {
          content_html?: string | null
          created_at?: string
          default_tags?: string[] | null
          id?: string
          key: string
          org_id: string
          title: string
          updated_at?: string
        }
        Update: {
          content_html?: string | null
          created_at?: string
          default_tags?: string[] | null
          id?: string
          key?: string
          org_id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      reports: {
        Row: {
          assigned_to: string | null
          author_id: string
          content_html: string | null
          created_at: string
          id: string
          internal_notes: string | null
          org_id: string
          priority: string | null
          status: string
          tags: string[] | null
          title: string
          type: string
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          author_id?: string
          content_html?: string | null
          created_at?: string
          id?: string
          internal_notes?: string | null
          org_id: string
          priority?: string | null
          status?: string
          tags?: string[] | null
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          author_id?: string
          content_html?: string | null
          created_at?: string
          id?: string
          internal_notes?: string | null
          org_id?: string
          priority?: string | null
          status?: string
          tags?: string[] | null
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      reservations: {
        Row: {
          created_at: string | null
          customer_name: string
          email: string
          id: string
          party_size: number
          phone: string
          reservation_date: string
          reservation_time: string
          special_requests: string | null
          status: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          customer_name: string
          email: string
          id?: string
          party_size: number
          phone: string
          reservation_date: string
          reservation_time: string
          special_requests?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          customer_name?: string
          email?: string
          id?: string
          party_size?: number
          phone?: string
          reservation_date?: string
          reservation_time?: string
          special_requests?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      risk_assessments: {
        Row: {
          created_at: string
          description: string
          id: string
          impact: string
          likelihood: string
          mitigation_plan: string | null
          risk_level: string
          risk_name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          impact: string
          likelihood: string
          mitigation_plan?: string | null
          risk_level: string
          risk_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          impact?: string
          likelihood?: string
          mitigation_plan?: string | null
          risk_level?: string
          risk_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      security_audit_logs: {
        Row: {
          action: string
          created_at: string | null
          details: Json | null
          id: string
          ip_address: unknown | null
          resource_id: string | null
          resource_type: string | null
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: unknown | null
          resource_id?: string | null
          resource_type?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: unknown | null
          resource_id?: string | null
          resource_type?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      security_settings: {
        Row: {
          allowed_ips: string[] | null
          created_at: string | null
          force_logout_all_devices: boolean | null
          geo_countries: string[] | null
          geo_restrictions: boolean | null
          id: string
          password_expiry_days: number | null
          password_min_length: number | null
          password_require_complexity: boolean | null
          require_2fa_for_roles: string[] | null
          session_ttl_minutes: number | null
          two_factor_enabled: boolean | null
          two_factor_method: string | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          allowed_ips?: string[] | null
          created_at?: string | null
          force_logout_all_devices?: boolean | null
          geo_countries?: string[] | null
          geo_restrictions?: boolean | null
          id?: string
          password_expiry_days?: number | null
          password_min_length?: number | null
          password_require_complexity?: boolean | null
          require_2fa_for_roles?: string[] | null
          session_ttl_minutes?: number | null
          two_factor_enabled?: boolean | null
          two_factor_method?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          allowed_ips?: string[] | null
          created_at?: string | null
          force_logout_all_devices?: boolean | null
          geo_countries?: string[] | null
          geo_restrictions?: boolean | null
          id?: string
          password_expiry_days?: number | null
          password_min_length?: number | null
          password_require_complexity?: boolean | null
          require_2fa_for_roles?: string[] | null
          session_ttl_minutes?: number | null
          two_factor_enabled?: boolean | null
          two_factor_method?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      service_inspections: {
        Row: {
          approved: boolean
          checklist: Json | null
          created_at: string
          created_by: string | null
          id: string
          inspector_id: string | null
          issues_found: Json | null
          job_id: string
          org_id: string
          result: string | null
          type: string
          updated_at: string
        }
        Insert: {
          approved?: boolean
          checklist?: Json | null
          created_at?: string
          created_by?: string | null
          id?: string
          inspector_id?: string | null
          issues_found?: Json | null
          job_id: string
          org_id: string
          result?: string | null
          type?: string
          updated_at?: string
        }
        Update: {
          approved?: boolean
          checklist?: Json | null
          created_at?: string
          created_by?: string | null
          id?: string
          inspector_id?: string | null
          issues_found?: Json | null
          job_id?: string
          org_id?: string
          result?: string | null
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      service_jobs: {
        Row: {
          assigned_technician_id: string | null
          bay: string | null
          completed_at: string | null
          cost_labor: number
          cost_parts: number
          cost_total: number | null
          created_at: string
          created_by: string | null
          id: string
          labor_hours: number
          org_id: string
          parts_used: Json | null
          request_id: string
          started_at: string | null
          status: string
          title: string
          tools: Json | null
          updated_at: string
        }
        Insert: {
          assigned_technician_id?: string | null
          bay?: string | null
          completed_at?: string | null
          cost_labor?: number
          cost_parts?: number
          cost_total?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          labor_hours?: number
          org_id: string
          parts_used?: Json | null
          request_id: string
          started_at?: string | null
          status?: string
          title: string
          tools?: Json | null
          updated_at?: string
        }
        Update: {
          assigned_technician_id?: string | null
          bay?: string | null
          completed_at?: string | null
          cost_labor?: number
          cost_parts?: number
          cost_total?: number | null
          created_at?: string
          created_by?: string | null
          id?: string
          labor_hours?: number
          org_id?: string
          parts_used?: Json | null
          request_id?: string
          started_at?: string | null
          status?: string
          title?: string
          tools?: Json | null
          updated_at?: string
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          advisor_id: string | null
          approval_at: string | null
          approval_status: string
          condition_notes: string | null
          created_at: string
          created_by: string | null
          customer_id: string | null
          description: string | null
          diagnostic_results: Json | null
          estimated_completion: string | null
          id: string
          intake_at: string
          media_count: number
          org_id: string
          priority: string | null
          requested_services: Json | null
          signature_url: string | null
          status: string
          technician_id: string | null
          updated_at: string
          vehicle_id: string | null
        }
        Insert: {
          advisor_id?: string | null
          approval_at?: string | null
          approval_status?: string
          condition_notes?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          description?: string | null
          diagnostic_results?: Json | null
          estimated_completion?: string | null
          id?: string
          intake_at?: string
          media_count?: number
          org_id: string
          priority?: string | null
          requested_services?: Json | null
          signature_url?: string | null
          status?: string
          technician_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Update: {
          advisor_id?: string | null
          approval_at?: string | null
          approval_status?: string
          condition_notes?: string | null
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          description?: string | null
          diagnostic_results?: Json | null
          estimated_completion?: string | null
          id?: string
          intake_at?: string
          media_count?: number
          org_id?: string
          priority?: string | null
          requested_services?: Json | null
          signature_url?: string | null
          status?: string
          technician_id?: string | null
          updated_at?: string
          vehicle_id?: string | null
        }
        Relationships: []
      }
      service_status_history: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          job_id: string
          notes: string | null
          org_id: string
          status: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          job_id: string
          notes?: string | null
          org_id: string
          status: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          job_id?: string
          notes?: string | null
          org_id?: string
          status?: string
        }
        Relationships: []
      }
      shop_profitability_snapshots: {
        Row: {
          cost_of_goods: number
          created_at: string
          discounts: number
          id: string
          labor_cost: number
          net_profit: number | null
          notes: string | null
          org_id: string
          overhead_cost: number
          period_end: string
          period_start: string
          revenue: number
          taxes: number
          updated_at: string
        }
        Insert: {
          cost_of_goods?: number
          created_at?: string
          discounts?: number
          id?: string
          labor_cost?: number
          net_profit?: number | null
          notes?: string | null
          org_id: string
          overhead_cost?: number
          period_end: string
          period_start: string
          revenue?: number
          taxes?: number
          updated_at?: string
        }
        Update: {
          cost_of_goods?: number
          created_at?: string
          discounts?: number
          id?: string
          labor_cost?: number
          net_profit?: number | null
          notes?: string | null
          org_id?: string
          overhead_cost?: number
          period_end?: string
          period_start?: string
          revenue?: number
          taxes?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "shop_profitability_snapshots_org_id_fkey"
            columns: ["org_id"]
            isOneToOne: false
            referencedRelation: "auto_orgs"
            referencedColumns: ["id"]
          },
        ]
      }
      status_incidents: {
        Row: {
          description: string | null
          id: string
          resolved_at: string | null
          severity: string
          started_at: string
          status: string
          title: string
          updates: Json
        }
        Insert: {
          description?: string | null
          id?: string
          resolved_at?: string | null
          severity?: string
          started_at?: string
          status?: string
          title: string
          updates?: Json
        }
        Update: {
          description?: string | null
          id?: string
          resolved_at?: string | null
          severity?: string
          started_at?: string
          status?: string
          title?: string
          updates?: Json
        }
        Relationships: []
      }
      subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          stripe_customer_id: string | null
          subscribed: boolean
          subscription_end: string | null
          subscription_tier: string | null
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          stripe_customer_id?: string | null
          subscribed?: boolean
          subscription_end?: string | null
          subscription_tier?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      subscription_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          id: string
          payment_date: string
          payment_id: string
          payment_method: string
          status: string
          subscription_id: string | null
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          currency?: string
          id?: string
          payment_date?: string
          payment_id: string
          payment_method: string
          status: string
          subscription_id?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          id?: string
          payment_date?: string
          payment_id?: string
          payment_method?: string
          status?: string
          subscription_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_payments_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_plans: {
        Row: {
          created_at: string
          features: Json | null
          id: string
          is_active: boolean | null
          name: string
          paypal_plan_id: string | null
          plan_id: string
          price_monthly: number
          price_yearly: number | null
          stripe_price_id: string | null
        }
        Insert: {
          created_at?: string
          features?: Json | null
          id?: string
          is_active?: boolean | null
          name: string
          paypal_plan_id?: string | null
          plan_id: string
          price_monthly: number
          price_yearly?: number | null
          stripe_price_id?: string | null
        }
        Update: {
          created_at?: string
          features?: Json | null
          id?: string
          is_active?: boolean | null
          name?: string
          paypal_plan_id?: string | null
          plan_id?: string
          price_monthly?: number
          price_yearly?: number | null
          stripe_price_id?: string | null
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          id: string
          paypal_subscription_id: string | null
          plan_id: string
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          trial_end: string | null
          trial_start: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          paypal_subscription_id?: string | null
          plan_id: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          paypal_subscription_id?: string | null
          plan_id?: string
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          trial_end?: string | null
          trial_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_requests: {
        Row: {
          category: string
          created_at: string
          email: string
          id: string
          message: string
          name: string
          priority: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        Insert: {
          category: string
          created_at?: string
          email: string
          id?: string
          message: string
          name: string
          priority?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          email?: string
          id?: string
          message?: string
          name?: string
          priority?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      support_ticket_attachments: {
        Row: {
          created_at: string
          file_name: string | null
          file_path: string
          id: string
          ticket_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          file_name?: string | null
          file_path: string
          id?: string
          ticket_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_name?: string | null
          file_path?: string
          id?: string
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_attachments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_ticket_comments: {
        Row: {
          body: string
          created_at: string
          id: string
          internal: boolean
          ticket_id: string
          user_id: string
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          internal?: boolean
          ticket_id: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          internal?: boolean
          ticket_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_ticket_comments_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      support_tickets: {
        Row: {
          assignee_id: string | null
          closed_at: string | null
          created_at: string
          description: string | null
          id: string
          priority: string
          session_id: string | null
          source: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assignee_id?: string | null
          closed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          priority?: string
          session_id?: string | null
          source?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignee_id?: string | null
          closed_at?: string | null
          created_at?: string
          description?: string | null
          id?: string
          priority?: string
          session_id?: string | null
          source?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      survey_responses: {
        Row: {
          created_at: string
          id: string
          rating: number | null
          response: Json
          survey_id: string | null
          ticket_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          rating?: number | null
          response: Json
          survey_id?: string | null
          ticket_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          rating?: number | null
          response?: Json
          survey_id?: string | null
          ticket_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "survey_responses_survey_id_fkey"
            columns: ["survey_id"]
            isOneToOne: false
            referencedRelation: "feedback_surveys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "survey_responses_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "support_tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          assigned_to: string | null
          comments: number | null
          created_at: string | null
          created_by: string | null
          description: string | null
          due_date: string | null
          id: number
          priority: string | null
          project_id: number | null
          project_name: string | null
          status: string | null
          title: string
          updated_at: string | null
        }
        Insert: {
          assigned_to?: string | null
          comments?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: number
          priority?: string | null
          project_id?: number | null
          project_name?: string | null
          status?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          assigned_to?: string | null
          comments?: number | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          due_date?: string | null
          id?: number
          priority?: string | null
          project_id?: number | null
          project_name?: string | null
          status?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_document_audit_logs: {
        Row: {
          action: string
          details: Json | null
          document_id: string | null
          id: string
          timestamp: string
          user_id: string
        }
        Insert: {
          action: string
          details?: Json | null
          document_id?: string | null
          id?: string
          timestamp?: string
          user_id: string
        }
        Update: {
          action?: string
          details?: Json | null
          document_id?: string | null
          id?: string
          timestamp?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tax_document_audit_logs_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "tax_documents_storage"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_documents: {
        Row: {
          client_id: string
          created_at: string | null
          description: string | null
          document_name: string
          document_type: string
          file_path: string
          file_size: number | null
          filing_stage: string
          form_type: string | null
          id: string
          is_generated_form: boolean | null
          mime_type: string | null
          tags: string[] | null
          tax_year: number
          updated_at: string | null
          uploaded_by: string | null
          verification_status: string | null
        }
        Insert: {
          client_id: string
          created_at?: string | null
          description?: string | null
          document_name: string
          document_type: string
          file_path: string
          file_size?: number | null
          filing_stage?: string
          form_type?: string | null
          id?: string
          is_generated_form?: boolean | null
          mime_type?: string | null
          tags?: string[] | null
          tax_year: number
          updated_at?: string | null
          uploaded_by?: string | null
          verification_status?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          description?: string | null
          document_name?: string
          document_type?: string
          file_path?: string
          file_size?: number | null
          filing_stage?: string
          form_type?: string | null
          id?: string
          is_generated_form?: boolean | null
          mime_type?: string | null
          tags?: string[] | null
          tax_year?: number
          updated_at?: string | null
          uploaded_by?: string | null
          verification_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_documents_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "expat_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      tax_documents_storage: {
        Row: {
          category: string
          country: string
          created_at: string
          document_name: string
          file_path: string
          file_size: number
          id: string
          mime_type: string
          original_filename: string
          tax_year: number
          updated_at: string
          upload_date: string
          uploaded_by: string
          user_id: string
        }
        Insert: {
          category: string
          country: string
          created_at?: string
          document_name: string
          file_path: string
          file_size: number
          id?: string
          mime_type: string
          original_filename: string
          tax_year: number
          updated_at?: string
          upload_date?: string
          uploaded_by: string
          user_id: string
        }
        Update: {
          category?: string
          country?: string
          created_at?: string
          document_name?: string
          file_path?: string
          file_size?: number
          id?: string
          mime_type?: string
          original_filename?: string
          tax_year?: number
          updated_at?: string
          upload_date?: string
          uploaded_by?: string
          user_id?: string
        }
        Relationships: []
      }
      tax_returns: {
        Row: {
          actual_completion: string | null
          actual_refund: number | null
          client_id: string
          client_notes: string | null
          created_at: string | null
          current_stage: string
          estimated_completion: string | null
          estimated_refund: number | null
          id: string
          internal_notes: string | null
          myexpattaxes_return_id: string | null
          priority: string | null
          return_type: string
          stage_updated_at: string | null
          tax_year: number
          taxes_owed: number | null
          updated_at: string | null
        }
        Insert: {
          actual_completion?: string | null
          actual_refund?: number | null
          client_id: string
          client_notes?: string | null
          created_at?: string | null
          current_stage?: string
          estimated_completion?: string | null
          estimated_refund?: number | null
          id?: string
          internal_notes?: string | null
          myexpattaxes_return_id?: string | null
          priority?: string | null
          return_type?: string
          stage_updated_at?: string | null
          tax_year: number
          taxes_owed?: number | null
          updated_at?: string | null
        }
        Update: {
          actual_completion?: string | null
          actual_refund?: number | null
          client_id?: string
          client_notes?: string | null
          created_at?: string | null
          current_stage?: string
          estimated_completion?: string | null
          estimated_refund?: number | null
          id?: string
          internal_notes?: string | null
          myexpattaxes_return_id?: string | null
          priority?: string | null
          return_type?: string
          stage_updated_at?: string | null
          tax_year?: number
          taxes_owed?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tax_returns_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "expat_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      tenant_members: {
        Row: {
          avatar_url: string | null
          email: string
          full_name: string | null
          id: string
          is_active: boolean | null
          joined_at: string | null
          last_active_at: string | null
          permissions: Json | null
          role: string
          status: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          email: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          joined_at?: string | null
          last_active_at?: string | null
          permissions?: Json | null
          role?: string
          status?: string
          tenant_id: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          email?: string
          full_name?: string | null
          id?: string
          is_active?: boolean | null
          joined_at?: string | null
          last_active_at?: string | null
          permissions?: Json | null
          role?: string
          status?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tenant_members_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      tenants: {
        Row: {
          created_at: string | null
          domain: string | null
          id: string
          is_active: boolean | null
          logo_url: string | null
          name: string
          primary_color: string | null
          secondary_color: string | null
          settings: Json | null
          slug: string
          subscription_plan: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          domain?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name: string
          primary_color?: string | null
          secondary_color?: string | null
          settings?: Json | null
          slug: string
          subscription_plan?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          domain?: string | null
          id?: string
          is_active?: boolean | null
          logo_url?: string | null
          name?: string
          primary_color?: string | null
          secondary_color?: string | null
          settings?: Json | null
          slug?: string
          subscription_plan?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      time_entries: {
        Row: {
          created_at: string | null
          description: string | null
          duration_minutes: number | null
          end_time: string | null
          id: string
          start_time: string
          task_id: string
          tenant_id: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          description?: string | null
          duration_minutes?: number | null
          end_time?: string | null
          id?: string
          start_time: string
          task_id: string
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          duration_minutes?: number | null
          end_time?: string | null
          id?: string
          start_time?: string
          task_id?: string
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_entries_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "project_tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_entries_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
        ]
      }
      transformation_assessments: {
        Row: {
          client_id: string
          completed_at: string | null
          created_at: string | null
          current_state: Json | null
          estimated_budget: number | null
          estimated_timeline: string | null
          gap_analysis: Json | null
          id: string
          name: string
          priority_score: number | null
          recommendations: Json | null
          status: string | null
          target_state: Json | null
          tenant_id: string
          updated_at: string | null
        }
        Insert: {
          client_id: string
          completed_at?: string | null
          created_at?: string | null
          current_state?: Json | null
          estimated_budget?: number | null
          estimated_timeline?: string | null
          gap_analysis?: Json | null
          id?: string
          name: string
          priority_score?: number | null
          recommendations?: Json | null
          status?: string | null
          target_state?: Json | null
          tenant_id: string
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          completed_at?: string | null
          created_at?: string | null
          current_state?: Json | null
          estimated_budget?: number | null
          estimated_timeline?: string | null
          gap_analysis?: Json | null
          id?: string
          name?: string
          priority_score?: number | null
          recommendations?: Json | null
          status?: string | null
          target_state?: Json | null
          tenant_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transformation_assessments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transformation_assessments_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      transformation_roadmaps: {
        Row: {
          assessment_id: string
          budget_estimate: number | null
          created_at: string | null
          dependencies: Json | null
          id: string
          key_activities: Json | null
          objectives: Json | null
          phase_name: string
          phase_order: number
          risks: Json | null
          status: string | null
          success_metrics: Json | null
          tenant_id: string
          timeline_weeks: number | null
          updated_at: string | null
        }
        Insert: {
          assessment_id: string
          budget_estimate?: number | null
          created_at?: string | null
          dependencies?: Json | null
          id?: string
          key_activities?: Json | null
          objectives?: Json | null
          phase_name: string
          phase_order: number
          risks?: Json | null
          status?: string | null
          success_metrics?: Json | null
          tenant_id: string
          timeline_weeks?: number | null
          updated_at?: string | null
        }
        Update: {
          assessment_id?: string
          budget_estimate?: number | null
          created_at?: string | null
          dependencies?: Json | null
          id?: string
          key_activities?: Json | null
          objectives?: Json | null
          phase_name?: string
          phase_order?: number
          risks?: Json | null
          status?: string | null
          success_metrics?: Json | null
          tenant_id?: string
          timeline_weeks?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "transformation_roadmaps_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "transformation_assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "transformation_roadmaps_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
      treatment_plans: {
        Row: {
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          name: string
          patient_id: string
          start_date: string | null
          status: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name: string
          patient_id: string
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          name?: string
          patient_id?: string
          start_date?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      treatment_steps: {
        Row: {
          completed_at: string | null
          description: string | null
          id: string
          name: string
          order_number: number
          status: string
          treatment_plan_id: string
        }
        Insert: {
          completed_at?: string | null
          description?: string | null
          id?: string
          name: string
          order_number: number
          status?: string
          treatment_plan_id: string
        }
        Update: {
          completed_at?: string | null
          description?: string | null
          id?: string
          name?: string
          order_number?: number
          status?: string
          treatment_plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "treatment_steps_treatment_plan_id_fkey"
            columns: ["treatment_plan_id"]
            isOneToOne: false
            referencedRelation: "treatment_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      us_pricing_benchmarks: {
        Row: {
          diagnostic_fee: number
          labor_rate: number
          parts_markup: number
          state: string
          updated_at: string
        }
        Insert: {
          diagnostic_fee: number
          labor_rate: number
          parts_markup: number
          state: string
          updated_at?: string
        }
        Update: {
          diagnostic_fee?: number
          labor_rate?: number
          parts_markup?: number
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "us_pricing_benchmarks_state_fkey"
            columns: ["state"]
            isOneToOne: true
            referencedRelation: "us_tax_rules"
            referencedColumns: ["state"]
          },
        ]
      }
      us_tax_rules: {
        Row: {
          rate: number
          state: string
        }
        Insert: {
          rate: number
          state: string
        }
        Update: {
          rate?: number
          state?: string
        }
        Relationships: []
      }
      user_notification_preferences: {
        Row: {
          category: string
          created_at: string | null
          email_enabled: boolean | null
          frequency: string | null
          id: string
          in_app_enabled: boolean | null
          push_enabled: boolean | null
          sms_enabled: boolean | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          category: string
          created_at?: string | null
          email_enabled?: boolean | null
          frequency?: string | null
          id?: string
          in_app_enabled?: boolean | null
          push_enabled?: boolean | null
          sms_enabled?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string | null
          email_enabled?: boolean | null
          frequency?: string | null
          id?: string
          in_app_enabled?: boolean | null
          push_enabled?: boolean | null
          sms_enabled?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_presence: {
        Row: {
          current_page: string | null
          device_info: Json | null
          last_seen: string | null
          status: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          current_page?: string | null
          device_info?: Json | null
          last_seen?: string | null
          status?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          current_page?: string | null
          device_info?: Json | null
          last_seen?: string | null
          status?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_profiles: {
        Row: {
          accent_color: string | null
          avatar_url: string | null
          company_logo_url: string | null
          company_name: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          phone: string | null
          primary_color: string | null
          role: Database["public"]["Enums"]["user_role"]
          secondary_color: string | null
          title: string | null
          updated_at: string
        }
        Insert: {
          accent_color?: string | null
          avatar_url?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          phone?: string | null
          primary_color?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          secondary_color?: string | null
          title?: string | null
          updated_at?: string
        }
        Update: {
          accent_color?: string | null
          avatar_url?: string | null
          company_logo_url?: string | null
          company_name?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          phone?: string | null
          primary_color?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          secondary_color?: string | null
          title?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      user_role_overrides: {
        Row: {
          created_at: string
          effect: string
          id: string
          org_id: string
          permission_key: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          effect?: string
          id?: string
          org_id: string
          permission_key: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          effect?: string
          id?: string
          org_id?: string
          permission_key?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      visitors: {
        Row: {
          assigned_to: string | null
          created_at: string
          email: string | null
          followup_status: string | null
          full_name: string
          id: string
          notes: string | null
          phone: string | null
          updated_at: string
          visit_date: string | null
        }
        Insert: {
          assigned_to?: string | null
          created_at?: string
          email?: string | null
          followup_status?: string | null
          full_name: string
          id?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          visit_date?: string | null
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          email?: string | null
          followup_status?: string | null
          full_name?: string
          id?: string
          notes?: string | null
          phone?: string | null
          updated_at?: string
          visit_date?: string | null
        }
        Relationships: []
      }
      workspace_bookings: {
        Row: {
          access_code: string | null
          access_type: Database["public"]["Enums"]["access_type"] | null
          check_in_time: string | null
          check_out_time: string | null
          client_id: string
          created_at: string | null
          deposit_amount: number | null
          deposit_paid: boolean | null
          end_time: string
          id: string
          incident_log: Json | null
          special_requests: string | null
          start_time: string
          status: Database["public"]["Enums"]["booking_status"] | null
          tenant_id: string
          total_amount: number
          updated_at: string | null
          workspace_id: string
        }
        Insert: {
          access_code?: string | null
          access_type?: Database["public"]["Enums"]["access_type"] | null
          check_in_time?: string | null
          check_out_time?: string | null
          client_id: string
          created_at?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          end_time: string
          id?: string
          incident_log?: Json | null
          special_requests?: string | null
          start_time: string
          status?: Database["public"]["Enums"]["booking_status"] | null
          tenant_id: string
          total_amount: number
          updated_at?: string | null
          workspace_id: string
        }
        Update: {
          access_code?: string | null
          access_type?: Database["public"]["Enums"]["access_type"] | null
          check_in_time?: string | null
          check_out_time?: string | null
          client_id?: string
          created_at?: string | null
          deposit_amount?: number | null
          deposit_paid?: boolean | null
          end_time?: string
          id?: string
          incident_log?: Json | null
          special_requests?: string | null
          start_time?: string
          status?: Database["public"]["Enums"]["booking_status"] | null
          tenant_id?: string
          total_amount?: number
          updated_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_bookings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "tenant_members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_bookings_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_bookings_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          amenities: Json | null
          capacity: number
          created_at: string | null
          daily_rate: number | null
          description: string | null
          floor_plan_url: string | null
          hourly_rate: number | null
          id: string
          images: Json | null
          is_available: boolean | null
          location_details: Json | null
          monthly_rate: number | null
          name: string
          tenant_id: string
          type: Database["public"]["Enums"]["workspace_type"]
          updated_at: string | null
        }
        Insert: {
          amenities?: Json | null
          capacity?: number
          created_at?: string | null
          daily_rate?: number | null
          description?: string | null
          floor_plan_url?: string | null
          hourly_rate?: number | null
          id?: string
          images?: Json | null
          is_available?: boolean | null
          location_details?: Json | null
          monthly_rate?: number | null
          name: string
          tenant_id: string
          type: Database["public"]["Enums"]["workspace_type"]
          updated_at?: string | null
        }
        Update: {
          amenities?: Json | null
          capacity?: number
          created_at?: string | null
          daily_rate?: number | null
          description?: string | null
          floor_plan_url?: string | null
          hourly_rate?: number | null
          id?: string
          images?: Json | null
          is_available?: boolean | null
          location_details?: Json | null
          monthly_rate?: number | null
          name?: string
          tenant_id?: string
          type?: Database["public"]["Enums"]["workspace_type"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workspaces_tenant_id_fkey"
            columns: ["tenant_id"]
            isOneToOne: false
            referencedRelation: "tenants"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_validation_triggers: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      calculate_commissions_for_deal: {
        Args: { p_deal_id: string }
        Returns: {
          agent_id: string
          agent_name: string
          commission_amount: number
          percentage: number
        }[]
      }
      check_user_purchase: {
        Args: { product_input: string; user_id_input: string }
        Returns: boolean
      }
      create_invoice_for_deal: {
        Args: { p_deal_id: string }
        Returns: string
      }
      create_return_and_movement: {
        Args: {
          p_org: string
          p_part: string
          p_qty: number
          p_reason: string
          p_ref_id?: string
          p_ref_type?: string
        }
        Returns: string
      }
      generate_report: {
        Args: {
          p_date_from: string
          p_date_to: string
          p_report_type: string
          p_tenant_id: string
        }
        Returns: Json
      }
      get_current_user_role: {
        Args: Record<PropertyKey, never>
        Returns: Database["public"]["Enums"]["user_role"]
      }
      has_org_role: {
        Args: {
          p_org: string
          p_role: Database["public"]["Enums"]["auto_org_role"]
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          role: Database["public"]["Enums"]["user_role"]
          user_id: string
        }
        Returns: boolean
      }
      is_org_member: {
        Args: { p_org: string }
        Returns: boolean
      }
      log_audit_change: {
        Args: {
          p_action: string
          p_ip_address?: string
          p_new_values?: Json
          p_old_values?: Json
          p_resource_id?: string
          p_resource_type: string
          p_user_agent?: string
          p_user_id: string
        }
        Returns: string
      }
      recalc_po_totals: {
        Args: { p_po: string }
        Returns: undefined
      }
      receive_purchase_order: {
        Args: { p_org: string; p_po: string }
        Returns: number
      }
      user_has_role: {
        Args: { role_check: Database["public"]["Enums"]["user_role"] }
        Returns: boolean
      }
    }
    Enums: {
      access_type: "qr_code" | "keycode" | "card" | "biometric"
      auto_org_role:
        | "owner"
        | "manager"
        | "service_advisor"
        | "technician"
        | "viewer"
      booking_status:
        | "pending"
        | "confirmed"
        | "cancelled"
        | "completed"
        | "no_show"
      campaign_type: "email" | "sms" | "whatsapp" | "phone" | "push"
      lead_source:
        | "website"
        | "social"
        | "referral"
        | "advertising"
        | "cold_outreach"
        | "event"
      membership_type: "hourly" | "daily" | "weekly" | "monthly" | "annual"
      project_status:
        | "planning"
        | "in_progress"
        | "review"
        | "completed"
        | "cancelled"
      task_priority: "low" | "medium" | "high" | "urgent"
      user_role: "owner" | "staff" | "client"
      workspace_type:
        | "private_office"
        | "shared_office"
        | "hot_desk"
        | "dedicated_desk"
        | "meeting_room"
        | "event_space"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      access_type: ["qr_code", "keycode", "card", "biometric"],
      auto_org_role: [
        "owner",
        "manager",
        "service_advisor",
        "technician",
        "viewer",
      ],
      booking_status: [
        "pending",
        "confirmed",
        "cancelled",
        "completed",
        "no_show",
      ],
      campaign_type: ["email", "sms", "whatsapp", "phone", "push"],
      lead_source: [
        "website",
        "social",
        "referral",
        "advertising",
        "cold_outreach",
        "event",
      ],
      membership_type: ["hourly", "daily", "weekly", "monthly", "annual"],
      project_status: [
        "planning",
        "in_progress",
        "review",
        "completed",
        "cancelled",
      ],
      task_priority: ["low", "medium", "high", "urgent"],
      user_role: ["owner", "staff", "client"],
      workspace_type: [
        "private_office",
        "shared_office",
        "hot_desk",
        "dedicated_desk",
        "meeting_room",
        "event_space",
      ],
    },
  },
} as const
